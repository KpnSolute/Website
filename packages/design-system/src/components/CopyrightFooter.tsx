export function CopyrightFooter() {
  return (
    <footer
      style={{
        background: 'var(--kpn-color-surface)',
        borderTop: '1px solid var(--kpn-color-border)',
        boxSizing: 'border-box',
        color: 'var(--kpn-color-text)',
        fontSize: 'var(--kpn-font-size-sm)',
        lineHeight: 1.5,
        overflowWrap: 'anywhere',
        padding: 'var(--kpn-space-3) var(--kpn-space-4)',
        textAlign: 'center',
      }}
    >
      &copy; {new Date().getFullYear()} Jeremiah J. McDowell. All rights reserved.
    </footer>
  );
}
