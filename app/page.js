export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>CVE-2025-66478 Test Application (Yarn)</h1>
      <p>Yarn resolutions Scanner Gap Test</p>

      <div style={{ marginTop: '2rem' }}>
        <h2>Test Commands:</h2>
        <ul>
          <li><code>yarn test</code> - Check for vulnerabilities</li>
          <li><code>yarn fix</code> - Apply security patches</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h3>Package Versions:</h3>
        <pre style={{ background: '#f0f0f0', padding: '1rem', borderRadius: '4px' }}>
{JSON.stringify({
  next: process.env.npm_package_dependencies_next || 'unknown',
  react: process.env.npm_package_dependencies_react || 'unknown',
  'react-dom': process.env.npm_package_dependencies_react_dom || 'unknown',
}, null, 2)}
        </pre>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#d4edda', borderRadius: '4px' }}>
        <h3>Variant: PRISTINE</h3>
        
        <p>This variant has no resolutions. Dependencies are as shown in package.json.</p>
        
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '4px' }}>
        <h3>Test Scenario:</h3>
        <p><strong>Yarn resolutions pins vulnerable version despite safe dependency declaration</strong></p>
        <ul>
          <li><code>resolutions</code> takes precedence over <code>dependencies</code></li>
          <li>Naive scanners only check <code>dependencies</code> field</li>
          <li>Yarn actually installs the resolved (vulnerable) version</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#d1ecf1', borderRadius: '4px' }}>
        <h3>Why This Matters:</h3>
        <p>
          Yarn <code>resolutions</code> is commonly used to:
        </p>
        <ul>
          <li>Force specific versions across the dependency tree</li>
          <li>Fix version conflicts between transitive dependencies</li>
          <li>Lock down security-sensitive packages</li>
        </ul>
        <p>
          <strong>Expected Scanner Behavior:</strong> Must check resolutions and warn when
          it pins to a vulnerable version.
        </p>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2>Verify Installed Version:</h2>
        <pre style={{ background: '#f0f0f0', padding: '1rem', borderRadius: '4px' }}>
yarn why next
# Should show 15.1.0 if resolutions are working
        </pre>
      </div>
    </main>
  )
}
