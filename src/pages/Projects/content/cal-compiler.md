---
title: CAL Compiler
subtitle: Java Compiler Frontend
desc: Java compiler frontend for CAL with ANTLR parsing, scoped semantic analysis, and three-address intermediate code generation.
tags:
  - Java
  - Compiler Design
  - ANTLR
  - Semantic Analysis
  - Intermediate Representation
detail: Parsing, semantic checks & IR
type: more
links:
  GitHub Repo: https://github.com/Eoghaning/Cal-Compiler
---

Java implementation of a compiler frontend for the CAL language. ANTLR 4 provides lexical and syntax analysis, followed by semantic checks and three-address intermediate representation generation.

![CAL source code passing through the compiler to three-address intermediate representation](cal-compiler-pipeline.svg)

The semantic analysis handles nested scopes, declarations, duplicate symbols, types, function calls, and return values. It also reports warnings for unused variables, parameters, and functions. After successful validation, the compiler writes generated `.ir` output beside the source file.

The repository includes example valid and invalid CAL programs. Build with the included PowerShell script and run the compiler with Java 17 or newer.
