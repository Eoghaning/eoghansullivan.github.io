---
title: ElGamal Digital Signature
subtitle: Python Cryptography Assignment
desc: Implements ElGamal key generation, signing, and verification in Python, using SHA-256 and a hand-written extended Euclidean algorithm.
tags:
  - Python
  - Cryptography
  - Digital Signatures
  - SHA-256
detail: Sign and verify a source file
type: more
links:
  GitHub Repo: https://github.com/Eoghaning/Elgamal-Signature
---

Python 3 implementation of the ElGamal digital signature scheme for a CSC1100 assignment. The program generates a key pair, signs the raw bytes of its own source file using a SHA-256 digest, and verifies the resulting signature.

![ElGamal key and message flow diagram](ElGamal-diagram.png)

Signing uses a random nonce and modular arithmetic; the nonce inverse is calculated with a hand-written extended Euclidean algorithm. Each run writes the public key and signature values to `y.txt`, `r.txt`, and `s.txt`.

The key and signature files must be kept together. Editing the source file after signing invalidates that signature.
