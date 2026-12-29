# GPU-accelerated radio astronomy imaging

**Role:** Software Research Assistant  
**Organisation:** Curtin Institute of Radio Astronomy  
**Period:** November 2025 – February 2026  
**Location:** Perth, WA

## Research objective

The research team was developing an efficient GPU-based software pipeline for processing complex data from radio telescopes. My work focused on the imaging pipeline, gridding, data quality and aspects of CPU/GPU processing. I used C++, ROCm HIP and the Pawsey Setonix supercomputer.

## My responsibilities

- I worked on converting antenna-pair indexing to baseline-based indexing to reduce redundant representations of antenna combinations.
- I studied UV gridding and the handling of complex measurements, invalid samples, spatial-frequency coordinates and symmetry in the imaging process.
- I added logic to identify anomalous baselines and frequency channels using the fraction of outlying samples and exclude problematic data during gridding.
- I worked on GPU gridding integration, including channel flag buffers and handling cases where anomaly flag data was unavailable.
- I contributed to support for Stokes V circular polarisation alongside Stokes I intensity imaging and reviewed images generated on CPU and GPU.
- I practised C++ memory layouts, OpenMP parallel programming, Git workflows and building and testing software in a supercomputing environment.

## Conceptual imaging workflow

```mermaid
flowchart LR
    A[Radio telescope measurements] --> B[Check data quality]
    B --> C[Exclude flagged data]
    C --> D[UV gridding]
    D --> E[Image formation]
    E --> F[Stokes I and V outputs]
```

This is a simplified explanation of the imaging stages, not a reproduction of the research code or internal system architecture.

## Engineering challenge

An early approach to anomaly detection flagged all channels, which produced a blank grid and image. I investigated the interaction between baseline and channel filtering, refined the channel analysis to account for already-flagged baselines and auto-correlations, and tested different data and thresholds. I compared good and bad baselines over a one-second observation window when investigating one dataset.

Integrating channel filtering into GPU gridding also required passing the correct flag information and handling cases where flags were not yet available. I learned to test changes incrementally and examine the output images rather than assuming that the code was correct just because it compiled.

## Outcome

The work contributed to improving data-quality handling and to CPU/GPU imaging development in the research pipeline. My original presentation includes CPU- and GPU-generated Stokes I and Stokes V images. It does not establish a measured runtime speedup, numerical agreement between CPU and GPU outputs or a quantitative scientific improvement, and none is claimed here.

## Skills developed

C++, ROCm HIP, OpenMP, Git, high-performance computing, scientific data processing, UV gridding, statistical anomaly detection, debugging and validation.

## Scope

This is a high-level placement case study. No internal research source code, screenshots, unpublished telescope data, output imagery or original presentation is included.
