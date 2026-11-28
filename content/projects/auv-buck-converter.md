---
title: AUV Buck Converter PCB
summary: Power-stage PCB for an autonomous underwater vehicle, laid out to minimize current-loop area, with the full bill of materials built from scratch.
tags: [Hardware]
tools: [Altium Designer, PCB layout, BOM]
date: Fall 2026
org: Carnegie Mellon University
status: Fab pending
art: pcb
featured: true
---

## Overview

A buck converter steps a higher supply voltage down to a lower one efficiently. I designed this board to power electronics on an **autonomous underwater vehicle (AUV)** at Carnegie Mellon.

## What I did

- Designed the buck converter PCB in **Altium Designer**.
- Independently created the complete **bill of materials (BOM)**.
- Laid out components and routing to **minimize current-loop areas**, which reduces radiated noise and voltage spikes in a switching supply.
- Kept selected loops away from the **high-energy magnetic components** (the inductor) to limit coupling into sensitive traces.

<!-- Add a screenshot of the layout:  ![Top copper layer in Altium](images/auv-layout.png) -->

## What's next

Fabrication and integration into the vehicle are pending. I'll add bring-up results and test measurements here once the board is built.
