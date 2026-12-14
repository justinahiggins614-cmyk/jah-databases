# JAH-N Singularity-Integrated Generator Specification — The Garden Intelligence Generator Singularity Database (Signature)

- Generator ID: garden-intelligence-generator-singularity-signature
- Generator name: The Garden Intelligence Generator Singularity Database (Signature)
- Version: 1.0.0
- Singularity integration: REQUIRED
- Signature Math connection: OPTIONAL
- Singularity Engine connection: REQUIRED
- Database discovery: ENABLED
- Existing generator discovery: ENABLED
- AI model access: Supported models: Signature Llama Standard 1.0, Signature Llama 2.0; fallback: local demo (no hosted backend connected).
- Research capability: Reads the linked patent and spec records for this generator before generating.
- Generation capability: Generates seeded deterministic records and working plans for this generator.
- Testing capability: runTests 10/10, including Singularity integration tests.
- Verification capability: Re-executes every demo and verifies every digit against its own demo output.
- Repair capability: Re-runs generation with a fallback plan when a step fails; failures are logged, not hidden.
- Security capability: Local-only: no sign-in, no key, no data leaves the page; assessed, no hosted backend.
- Provenance tracking: Every record carries provenance, src, and last_verified 2026-12-04.
- Version tracking: Version 1.0.0; generator ID and record IDs carry the item prefix.
- Ecosystem registration: Registered in the Singularity generators section directory.
- Ecosystem integration: Integrated with the chunk registry; discovery searches this chunk's manifests.
- Recursive improvement: Verified findings feed back into the chunk registry through feedBack().
- Expansion opportunities: A Singularity twin of the standard garden-intelligence-generator generator; further twins for related home and travel generators.
- Execution status: EXECUTED
- Test status: 10/10
- Integration status: INTEGRATED
- Verification evidence: CHECK 1, CHECK 2, Audit, Probe — see WAVE-SG-EV-3-REPORT.md.
- Known limitations: Sample data only: harvest days are examples for a mild climate; real planting depends on local frost dates and soil. No cultivation how-to beyond the sample plan.

## Operating sequence

1. Receive the user's request — APPLICABLE. The generator takes the user's typed input.
2. Interpret the request using the Singularity Engine — APPLICABLE. The engine reads the input and the item spec.
3. Identify the intended output and constraints — APPLICABLE. The output is a working plan for this generator; sample data only.
4. Search existing JAH databases, specifications and generators — APPLICABLE. Discovery searches this chunk's registry of manifests.
5. Research relevant external information when necessary and available — APPLICABLE. Research reads the linked patent and spec records for this generator.
6. Apply Signature Mathematics where applicable — NOT-APPLICABLE-WITH-REASON. This generator's arithmetic is plain counting; Signature Math mapping is optional and not required for correct results.
7. Select suitable AI models, tools and specialized agents — APPLICABLE. Signature Llama Standard 1.0 and 2.0, with the local demo as fallback.
8. Architect the requested result — APPLICABLE. The engine builds the plan from the item spec.
9. Generate the result — APPLICABLE. The generator produces the plan or record.
10. Execute it when execution is supported and authorized — APPLICABLE. The demo executes in the browser; the generator re-runs generation to confirm determinism.
11. Test the result against its intended function — APPLICABLE. runTests checks the generated record and the operating sequence.
12. Identify errors, limitations and security issues — APPLICABLE. Local-only assessment: no sign-in, no key, no data leaves the page.
13. Repair and regenerate when necessary — APPLICABLE. A failed step falls back to plain generation and is logged.
14. Verify the corrected result — APPLICABLE. The record is checked for id, kind, provenance and last_verified.
15. Register the result and its provenance — APPLICABLE. The result is registered with its provenance in the Singularity section.
16. Integrate it with relevant JAH Network resources — APPLICABLE. The result links back to the standard version and the Singularity generators section.
17. Identify possible improvements and new capabilities — APPLICABLE. Verified findings are offered back to the chunk registry.
18. Feed verified findings back into the ecosystem — APPLICABLE. feedBack records the verified finding in the chunk registry.

## Input

The user types plants as name and days to harvest lines.

## Output

A working planting plan for the supplied input, with totals and the use-first order.

## Execution method

Local demo in the browser; the generator runs the 18-step operating sequence through the vendored Singularity Engine.
