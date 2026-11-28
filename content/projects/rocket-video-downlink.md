---
title: Rocket Video Downlink
summary: SystemVerilog logic on an FPGA that unpacks a rocket's camera data stream so video can be sent down to a ground computer.
tags: [FPGA, Hardware]
tools: [SystemVerilog, FPGA]
date: Fall 2026
org: Carnegie Mellon University
status: In progress
art: pipeline
artLabels: [FRAMES, DEFRAME, DECODE, DEMUX]
featured: true
---

## Overview

Cameras on a rocket produce a continuous stream of data that has to reach a computer on the ground as watchable video. I'm writing the FPGA logic in that camera-data pipeline.

## What I'm building

- **Deframing:** finding frame boundaries in the incoming bitstream and extracting the payload.
- **Error decoding:** detecting and correcting transmission errors before data moves on.
- **Demultiplexing by stream ID:** routing each packet to the right video stream so multiple cameras can share one link.

All of it is written in **SystemVerilog**, a hardware description language I'm actively building proficiency in.

<!-- Add a block diagram or simulation waveform:  ![Simulation waveform](images/downlink-waveform.png) -->

## Status

In progress. I'll post simulation results and on-hardware testing as the pipeline comes together.
