# Curriculum

## Implementation Plan

### Overview
Build a CLI application that loads a pretrained EfficientNet-B0 ONNX model, preprocesses an input image using OpenCV, runs inference via the ONNX Runtime C++ API, and prints top-1 and top-5 predictions with confidence scores. Build order: foundation → data flow → polish.

### Components (in build order)

#### 1. Build System (CMake)
- What it does: Sets up the C++17 build, links ONNX Runtime and OpenCV, enables AddressSanitizer in Debug
- Files to create: `CMakeLists.txt`, `cmake/FindONNXRuntime.cmake`
- Key decisions: C++17 for `std::filesystem` and `std::optional`; ASan in Debug for memory safety verification
- Dependencies: none

#### 2. CLI Argument Parsing
- What it does: Parse `--model` and `--image` flags, validate file paths exist, return a `Config` struct
- Files to create: `src/cli.h`, `src/cli.cpp`
- Key decisions: Use `std::filesystem` for path validation; simple `std::unordered_map`-based parser
- Dependencies: Build System

#### 3. Image Preprocessing Pipeline
- What it does: Load image with OpenCV, resize to 224x224, normalize with ImageNet mean/std, convert HWC→NCHW float tensor
- Files to create: `src/preprocess.h`, `src/preprocess.cpp`
- Key decisions: Hardcode ImageNet normalization constants (mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]); `cv::Mat` → `std::vector<float>` in NCHW layout
- Dependencies: Build System

#### 4. ONNX Model Loading & Inference
- What it does: Create `Ort::Env` + `Ort::Session`, prepare input tensor from preprocessed data, run `session.Run()`, extract output logits
- Files to create: `src/inference.h`, `src/inference.cpp`
- Key decisions: RAII wrapper for `Ort::Session`; use `Ort::MemoryInfo::CreateCpu`; return `InferenceResult` struct with raw logits
- Dependencies: Build System, Pointers & Memory Management, CMake

#### 5. Output Parsing & Display
- What it does: Apply softmax to logits, extract top-1 and top-5 indices + confidence scores, pretty-print with ImageNet class labels
- Files to create: `src/output.h`, `src/output.cpp`
- Key decisions: Load ImageNet class labels from `imagenet_classes.txt`; softmax computed in-place
- Dependencies: Inference

#### 6. Integration & Memory Safety
- What it does: Wire CLI → preprocess → inference → output in `main.cpp`; run under ASan/Valgrind; fix leaks; verify against success criteria
- Files to create: `src/main.cpp`
- Key decisions: Each component owned by `main` via `std::unique_ptr`; error handling via `try/catch` on `Ort::Exception`; verify clean compile, correct top-1, no leaks
- Dependencies: All above components

## Concept Gaps (Socratic targets)
| # | Concept | Component | Dependencies | Self-Assessed | Measured | Gap | Priority |
|---|---------|-----------|-------------|--------------|----------|-----|----------|
| 1 | C++ Pointers & Memory Management | Model Loading | (none) | Beginner | -- | Strong gap | * |
| 2 | Smart Pointers & RAII | Model Loading | 1 | Beginner | -- | Strong gap | * |
| 3 | CMake Build System | Build System | (none) | Beginner | -- | Strong gap | * |
| 4 | ONNX Runtime C++ API | Model Loading | 1, 2, 3 | Beginner | -- | Strong gap | * |
| 5 | Image Preprocessing with OpenCV (C++) | Preprocessing | 1 | Intermediate (Python) | -- | Hidden gap | |
| 6 | Tensor Operations & Memory Layout (NCHW) | Inference | 2, 4 | Intermediate (concept) | -- | Hidden gap | |
| 7 | Inference Pipeline & Output Parsing | Inference | 4, 5, 6 | Beginner | -- | Strong gap | |
| 8 | CLI Argument Parsing in C++ | CLI Interface | 3 | Beginner | -- | Strong gap | |
| 9 | Memory Safety & Debugging (Valgrind/ASan) | Verification | 1, 2, 6 | Beginner | -- | Strong gap | |

## Sources (research cache)
### ONNX Runtime C++ API
- ONNX Runtime C++ tutorial (MNIST): https://onnxruntime.ai/docs/tutorials/mnist_cpp.html -- official end-to-end C++ inference example
- Comprehensive C/C++ API reference: https://mintlify.com/microsoft/onnxruntime/inference/c-cpp-api -- complete API with RAII patterns and code examples
- ONNX Runtime inference examples: https://github.com/microsoft/onnxruntime-inference-examples/tree/main/c_cxx/ort_tutorial -- official GitHub samples with CMake setup

### Smart Pointers & RAII
- Smart Pointers and Memory Management in C++17: https://blog.miguens.one/posts/2025/03/smart-pointers-and-memory-management-in-c-17/ -- in-depth guide with best practices
- Smart Pointers (Modern C++) — Microsoft Learn: https://docs.microsoft.com/en-us/cpp/cpp/smart-pointers-modern-cpp -- official RAII principle and smart pointer usage
- Smart Pointers Cheat Sheet: https://cppcheatsheet.com/notes/cpp/cpp_smartpointers.html -- quick reference with common pitfalls and C++20/23 additions

### CMake Build System
- C++ for ML in 2025: Optimizing ONNX Runtime Integration: https://markaicode.com/cpp-machine-learning-onnx-runtime-2025/ -- CMake setup for ONNX Runtime + OpenCV, C++17
- ONNX Runtime CMakeLists.txt: https://github.com/microsoft/onnxruntime-inference-examples/blob/7a635daa/c_cxx/CMakeLists.txt -- official CMake config for C++ samples
- YOLO CMake OpenCV ONNX C++: https://github.com/developer239/yolo-cmake-opencv-onnx-cpp -- ready-to-use CMake template for OpenCV + ONNX Runtime