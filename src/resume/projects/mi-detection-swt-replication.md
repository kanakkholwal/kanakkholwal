---
id: "mi-detection-swt-replication"
title: "Inferior MI Detection: Paper Replication"
href: "https://github.com/kanakkholwal/mi-detection-using-swt-ml"
dates: "Oct 2025"
active: false
order: 100
status: "Experiment"
category: "AI & research"
description: "A Python replication of a published method that detects inferior myocardial infarction from ECG using stationary wavelet features and KNN."
technologies:
  - "Python"
  - "PyWavelets"
  - "scikit-learn"
  - "WFDB"
  - "SciPy"
  - "pandas"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/mi-detection-using-swt-ml"
    icon: "github"
  - label: "Paper"
    url: "https://link.springer.com/article/10.1007/s11760-017-1146-z"
    icon: "book"
---

## Overview

I replicated Sharma and Sunkaria's method for detecting inferior myocardial infarction (IMI) from ECG signals, published in Signal, Image and Video Processing. The pipeline runs on the PTB Diagnostic ECG Database using leads II, III and aVF, and writes every run's features, metrics and charts to a results folder.

## Highlights

- **Paper pipeline:** Downsample to 250 Hz, remove baseline wander with median filters, smooth, then cut 3.072 s segments.
- **Wavelet features:** A 6-level `db5` stationary wavelet transform on each segment and its square, with entropy, energy and slope features per sub-band.
- **Feature ranking:** Gain ratio picks the top 10 features, then KNN (k=3) is scored with 10-fold cross-validation.

## Results

:::stats
- **93.3%** accuracy (paper: 98.69%)
- **0.964** AUC
- **9,175** segments
:::

:::callout{type="note" title="Why the gap"}
I approximated sample entropy for speed, which is the main difference from the paper's pipeline. The 10 folds split by segment, not by patient, so beats from one person can land on both sides. My [M.Tech thesis](/docs/research/ecg-mi-detection-thesis) is built around fixing exactly that.
:::
