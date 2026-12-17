---
title: Crypto from Scratch
subtitle: Educational Cryptographic Primitives
desc: Implements password-based file encryption with AES-256-CBC and RSA key wrapping, including hand-written CBC chaining and modular exponentiation.
tags:
  - Python
  - Cryptography
  - AES
  - RSA
  - SHA-256
detail: File encryption implementation
type: more
links:
  GitHub Repo: https://github.com/Eoghaning/Crypto-from-Scratch
---

Educational cryptographic implementation in Python 3, using the standard library and the `cryptography` package for single-block AES operations.

![Padlock and encrypted text illustration](Cryptography-lock.png)

The file-encryption script derives a key by repeatedly applying SHA-256 to a password and random salt, implements AES-256-CBC chaining, and wraps the password with textbook RSA using hand-written square-and-multiply modular exponentiation. It writes the salt, IV, and wrapped password to separate files.

This project is for learning only. Textbook RSA and unauthenticated CBC with zero padding are not suitable for real-world security.
