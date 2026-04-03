# Screen Spec — New Collateral Intake

## Purpose
Let AM/DM describe what they need conversationally while the system extracts structure and flags missing information.

## Layout
- Left: chat-style intake thread
- Right: extracted fields + missing fields checklist
- Bottom utility area: upload zone, referenced transcript tag, output type selector
- Sticky footer actions: `Save Draft`, `Generate Draft`, `Link Existing Engagement`

## Key Elements
- Message bubbles for user/system prompts
- Suggested prompts/chips
- File upload dropzone
- Field extraction cards with confidence tags
- Missing input checklist

## States
- Loading extraction
- Empty chat
- Upload in progress
- Validation warning for missing critical fields

## Mobile
- Right rail collapses into tabs: `Extracted`, `Missing`, `Uploads`
