---
title: Bitboard Chess
summary: Chess software built from scratch in Python with object-oriented design and bitwise operations for speed.
tags: [Software]
tools: [Python, OOP, Bitboards]
date: Fall 2026
org: Carnegie Mellon University
role: Course project
art: chess
featured: true
---

## Overview

A from-scratch implementation of chess, written as a course project at Carnegie Mellon.

## How it works

- **Object-oriented design** keeps the board, pieces, and game rules cleanly separated.
- **Bitwise operations** represent the board as 64-bit integers ("bitboards"), so move generation is a handful of fast bit shifts and masks instead of loops over squares.
- Built with **computational efficiency** in mind, as a foundation for a full chess engine.

<!-- Add a link to the code by putting  repo: https://github.com/...  in the box at the top of this file -->

## What's next

Using it as the base for chess-engine work (search and evaluation).
