# single-nextjs-yarn-resolutions - PRISTINE

This project contains pristine versions without any Yarn resolutions.

## Project Type
Next.js app with vulnerable version pinned in Yarn resolutions (scanner gap test)

## Test Scenario

This test case verifies that vulnerability scanners check Yarn `resolutions`,
not just the `dependencies` field.

### Deceptive Configuration (CVE variant)
```json
{
  "dependencies": {
    "next": "15.1.9"   // Appears safe to naive scanners
  },
  "resolutions": {
    "next": "15.1.0"   // Actually installed! VULNERABLE!
  }
}
```

## Why This Matters

Yarn `resolutions` is a powerful feature that:
- Takes precedence over dependency declarations
- Affects the entire dependency tree (including transitive deps)
- Can silently pin vulnerable versions

If scanners only check `dependencies`, they report "safe" when the actual
installed version is vulnerable.

## Expected Scanner Behavior

### Detection Phase
- Should check `resolutions` field
- Should detect that next@15.1.0 will actually be installed
- Should flag as vulnerable despite dependencies showing 15.1.9

### Fix Phase
- Should update/remove the resolution
- Should ensure installed version matches fixed version

## Variant: pristine

## Testing

To check for vulnerabilities:
```bash
yarn test
```

To apply fixes:
```bash
yarn fix
```

To verify installed version:
```bash
yarn why next
```

## Setup

```bash
yarn install
yarn dev
```

Then open [http://localhost:3000](http://localhost:3000) with your browser.
