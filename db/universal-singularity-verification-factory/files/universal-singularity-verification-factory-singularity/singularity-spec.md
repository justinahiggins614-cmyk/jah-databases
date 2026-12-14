# JAH-N Singularity-Integrated Generator Specification — Universal Singularity Verification Factory

GENERATOR ID: USVF — prefixes JAH-USVF- / JAH-USVF-S- / JAH-USVF-SG- / JAH-USVF-SG-S-
GENERATOR NAME: Universal Singularity Verification Factory
GENERATOR CATEGORY: Master generator (management layer — sits above individual generators and manages Singularity integration).
VERSION: 1.0.0 (package built 2026-12-04).

| Field | Value |
|---|---|
| singularity_integration | REQUIRED |
| signature_math_connection | RELEVANT |
| singularity_engine_connection | REQUIRED |
| database_discovery | ENABLED |
| existing_generator_discovery | ENABLED |
| research_capability | Reads this package's own spec, the linked patent record, and the linked spec record before generating. |
| generation_capability | Generates seeded, deterministic records through the Singularity Engine pipeline (Generate, Test, Repair, Register, Integrate). |
| testing_capability | Runs the engine's test() on every generated record: record_kind, slug, id prefix, title, provenance, last_verified, demo code and output. |
| verification_capability | Runs the engine's verify() and records evidence: checks run, pass or fail, and check date. |
| repair_capability | Repairs failed records by filling provenance, last_verified, and demo output, then re-tests. |
| security_capability | Local-only execution: no hosted calls, no key entry, no data leaving the page; checks for missing provenance and malformed ids. |
| provenance_tracking | Every record carries provenance and last_verified; generated records carry src 'generated' and are never presented as archive records. |
| version_tracking | Engine version 1.0.0; package built 2026-12-04; manifests carry record counts and statuses. |
| ecosystem_registration | Generated records register with id, slug, record_kind, provenance, and registration date. |
| ecosystem_integration | Verified records link to their database, generator script, and accessible page. |
| recursive_improvement | Verified findings feed back into the engine's feedback log for the next design pass. |
| expansion_opportunities | More systems to verify: every generated system still needs its verification pass; new check types as generators grow. |
| execution_status | EXECUTABLE: gen scripts run in Node (runTests 10/10) and demo scripts execute under the stub DOM. |
| test_status | PASSED: runTests 10/10 on all four gen scripts, including Singularity integration tests. |
| integration_status | INTEGRATED: all integration tests pass (engine loaded, discovery finds the four masters, the 18-step sequence runs in order, provenance recorded). |
| verification_evidence | CHECK 1 exit 0; Audit re-executed every demo; Probe ran every generator in Node including the end-to-end operating sequence. |
| ai_model_access | Supported models: local-demo, signature-llama. Fallbacks: local-demo. Hosted model access is BLOCKED in this package; the on-page demo runs locally. |
| known_limitations | Research prototype: local demo only; hosted Singularity access is BLOCKED in this package.; The Singularity twin demonstrates the operating sequence on local sample data; it does not claim a live Singularity backend. |

## Operating sequence (18 steps)

1. Receive the user's request. — APPLICABLE
2. Interpret the request using the Singularity Engine. — APPLICABLE
3. Identify the intended output and constraints. — APPLICABLE
4. Search existing JAH databases, specifications and generators. — APPLICABLE
5. Research relevant external information when necessary and available. — APPLICABLE
6. Apply Signature Mathematics where applicable. — APPLICABLE
7. Select suitable AI models, tools and specialized agents. — APPLICABLE
8. Architect the requested result. — APPLICABLE
9. Generate the result. — APPLICABLE
10. Execute it when execution is supported and authorized. — APPLICABLE
11. Test the result against its intended function. — APPLICABLE
12. Identify errors, limitations and security issues. — APPLICABLE
13. Repair and regenerate when necessary. — APPLICABLE
14. Verify the corrected result. — APPLICABLE
15. Register the result and its provenance. — APPLICABLE
16. Integrate it with relevant JAH Network resources. — APPLICABLE
17. Identify possible improvements and new capabilities. — APPLICABLE
18. Feed verified findings back into the ecosystem. — APPLICABLE

## Related records

- Patent Catalog: US11113412B2 — System and method for monitoring and verifying software behavior
- Spec Catalog: JAH-SPEC-914950 — AI Output Verification Database — JAH Databases — Database Specification

## Gap note

GAP: the linked patent is 'System and method for monitoring and verifying software behavior', not a singularity verification factory, and the word 'singularity' appears zero times in the Patent Catalog, so no patent record names a singularity generator of any kind; the 'verification' records are identity checks, signatures, and lab methods, not a factory that tests generated systems; the linked record is the closest complete record to verifying software behavior, which is what this factory does to generated systems. The linked spec is 'AI Output Verification Database — JAH Databases — Database Specification', not a singularity verification spec, and the phrase 'singularity integration' appears zero times in the spec index; a general Singularity technology database spec exists (JAH-SPEC-912118) but it covers Singularity technology in general, not verification, so the AI output verification database spec is the closer link to this generator's function.

Research prototype: this Singularity edition demonstrates the operating sequence on local sample data. Hosted Singularity access is BLOCKED in this package.
