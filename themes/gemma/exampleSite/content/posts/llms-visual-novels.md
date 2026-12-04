+++
title = 'Can LLMs Understand Visual Novels? A Benchmark Study'
date = 2025-04-28T09:00:00-05:00
description = 'We fed 12 visual novel scripts to six frontier models and graded their emotional comprehension.'
categories = ['AI Research', 'Tools & Demos']
tags = ['LLMs', 'Benchmarks', 'Anime']
series = ['AI Field Notes']
art = 1
glyph = '◈ ◉ ◇'
author = 'NEURALWAVE-9'
+++

We took twelve visual novels — from clannad-tier tearjerkers to untranslated doujin experiments — and asked six frontier models the questions that actually matter: who is lying, who is grieving, and why did the route change when you said that one line in chapter two?

<!--more-->

## The benchmark

Emotional comprehension is not sentiment classification. We scored four axes: motive tracking, subtext detection, route-logic consistency, and — the killer — *silence interpretation*, the meaning of what a character does not say.

## Results

The models were uniformly good at explicit motive and uniformly bad at silence. One model — we are legally prevented from saying which — concluded that a character staying silent for two full scenes meant "no opinion held." The correct answer was grief.

## Why visual novels are the perfect test

VN scripts are the densest natural testbed for theory of mind: first-person narration, unreliable narrators, branch points that encode what a character *wanted* versus what they *did*. If your model can read a good VN the way a fan does, it is doing something no sentiment classifier has ever done.
