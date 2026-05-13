# Session 001 -- 2026-05-13

## Context
- Project: C++ ONNX Runtime Inference App
- Curriculum position: Concept 1/9 (C++ Pointers & Memory Management)

### Concept: C++ Pointers & Memory Management
- Question: Your main.cpp creates an Ort::Session and passes a raw pointer to it into your inference function. What happens to that session's memory if the inference function throws an Ort::Exception mid-way through?
- Answer quality: Weak
- Gate opened by: IDK (explanation given)
- Tier before: 1 → Tier after: 2
- Explanation given: yes
- Flagged for revisit: yes
- Sources consulted: Smart Pointers (Modern C++) — Microsoft Learn
- Related component: Model Loading

### Concept: Smart Pointers & RAII
- Question: What does std::unique_ptr guarantee that a raw pointer doesn't, and what does it prevent you from doing?
- Answer quality: Familiar
- Follow-up (drill-down): What operation would you use to transfer ownership of a unique_ptr to a different component, and what happens to the original?
- Follow-up quality: Familiar (correct on std::move, didn't mention original becomes nullptr)
- Gate opened by: drill-down answer
- Tier before: 1 → Tier after: 3
- Explanation given: yes (original becomes nullptr after move)
- Flagged for revisit: no
- Sources consulted: Smart Pointers (Modern C++) — Microsoft Learn, Smart Pointers Cheat Sheet
- Related component: Model Loading

### Concept: CMake Build System
- Question: When find_package(onnxruntime REQUIRED) fails, what happens at build time, and what does REQUIRED change?
- Answer quality: IDK
- Gate opened by: IDK (explanation given)
- Tier before: 1 → Tier after: 2
- Explanation given: yes
- Flagged for revisit: yes
- Sources consulted: C++ for ML in 2025: Optimizing ONNX Runtime Integration, ONNX Runtime CMakeLists.txt
- Related component: Build System

### Concept: ONNX Runtime C++ API
- Question: Why does Ort::Env need to outlive Ort::Session? What happens if Env is destroyed first?
- Answer quality: Familiar (understood Env is shared infrastructure, missed UB/crash consequence)
- Follow-up (drill-down): Where should Env be declared relative to the unique_ptr<Session> in main.cpp?
- Follow-up quality: Strong (correct — one scope above, destruction order handles it)
- Gate opened by: drill-down answer
- Tier before: 1 → Tier after: 3
- Explanation given: yes (dangling pointers → UB → segfault)
- Flagged for revisit: no
- Sources consulted: ONNX Runtime C++ tutorial, Comprehensive C/C++ API reference
- Related component: Model Loading

### Concept: Image Preprocessing with OpenCV (C++)
- Question: Why is cv::resize(src, src, ...) a bad idea in your pipeline, even though it "works"?
- Answer quality: Familiar (correct instinct about separate copy, wrong reasoning about error recovery)
- Gate opened by: answer
- Tier before: 1 → Tier after: 3
- Explanation given: yes (in-place not supported, read-write conflict, ref counting corruption)
- Flagged for revisit: no
- Sources consulted: N/A (grounded in project spec)
- Related component: Preprocessing

### Concept: Tensor Operations & Memory Layout (NCHW)
- Question: What does buffer[offset] represent for a given (c, h, w) coordinate, and what's the offset formula?
- Answer quality: IDK
- Gate opened by: IDK (explanation given)
- Tier before: 1 → Tier after: 2
- Explanation given: yes (NCHW layout, offset formula, comparison to PyTorch permute)
- Flagged for revisit: yes
- Sources consulted: N/A (grounded in project spec)
- Related component: Inference

### Concept: Inference Pipeline & Output Parsing
- Question: What happens to tensor data when Ort::Value goes out of scope, and why is your vector<float> copy safe?
- Answer quality: Familiar (correct instinct about copy safety, incomplete on RAII destruction reasoning)
- Gate opened by: answer
- Tier before: 1 → Tier after: 2
- Explanation given: yes (Ort::Value RAII frees buffer, copy independence, dangling pointer risk without copy)
- Flagged for revisit: no
- Sources consulted: N/A (grounded in project spec)
- Related component: Inference

### Concept: CLI Argument Parsing in C++
- Question: Why validate file paths upfront with std::filesystem::exists() instead of letting cv::imread and Ort::Session fail on bad paths?
- Answer quality: IDK (agreed with wrong argument)
- Gate opened by: IDK (explanation given)
- Tier before: 1 → Tier after: 2
- Explanation given: yes (cv::imread silently returns empty Mat, Ort::Exception is cryptic, early validation = clear error messages + fail fast)
- Flagged for revisit: yes
- Sources consulted: N/A (grounded in project spec)
- Related component: CLI Interface

### Concept: Memory Safety & Debugging (Valgrind/ASan)
- Question: If unique_ptr prevents leaks, what does ASan catch that smart pointers don't?
- Answer quality: IDK
- Gate opened by: IDK (explanation given)
- Tier before: 1 → Tier after: 2
- Explanation given: yes (buffer overflows, use-after-free — smart pointers prevent leaks, ASan prevents corruption)
- Flagged for revisit: yes
- Sources consulted: N/A (grounded in project spec)
- Related component: Verification

---

## Session End
- Topics covered: 9/9
- Tier changes:
  - C++ Pointers & Memory Management: 1 → 2 (Exposed)
  - Smart Pointers & RAII: 1 → 3 (Familiar)
  - CMake Build System: 1 → 2 (Exposed)
  - ONNX Runtime C++ API: 1 → 3 (Familiar)
  - Image Preprocessing with OpenCV (C++): 1 → 3 (Familiar)
  - Tensor Operations & Memory Layout: 1 → 2 (Exposed)
  - Inference Pipeline & Output Parsing: 1 → 2 (Exposed)
  - CLI Argument Parsing in C++: 1 → 2 (Exposed)
  - Memory Safety & Debugging: 1 → 2 (Exposed)
- New weak areas: Pointers, CMake, Tensor Layout, CLI Parsing, Memory Safety (all Exposed)
- Next recommended: Revisit Exposed concepts before implementation