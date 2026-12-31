/**
 * Helper to check if a URL points to a checkout destination.
 */
function isCheckoutUrl(rawUrl: string): boolean {
  if (!rawUrl || rawUrl.startsWith('#') || rawUrl.startsWith('javascript:') || rawUrl.startsWith('mailto:') || rawUrl.startsWith('tel:')) {
    return false;
  }
  const lower = rawUrl.toLowerCase();
  return lower.includes('checkout') || lower.includes('zuptos.com.br');
}

/**
 * Merges ALL query parameters from window.location.search into baseUrl
 * while preserving every existing query parameter on the destination URL.
 * Does not fire any InitiateCheckout event.
 */
export function buildCheckoutUrl(baseUrl: string): string {
  if (typeof window === 'undefined' || !baseUrl) {
    return baseUrl;
  }

  try {
    const currentParams = new URLSearchParams(window.location.search);
    if ([...currentParams.keys()].length === 0) {
      return baseUrl;
    }

    const target = new URL(baseUrl, window.location.href);
    currentParams.forEach((value, key) => {
      if (!target.searchParams.has(key)) {
        target.searchParams.append(key, value);
      }
    });

    return target.toString();
  } catch {
    return baseUrl;
  }
}

/**
 * Redirect helper for button onclick handlers that forwards all URL params.
 */
export function redirectToCheckout(baseUrl: string): void {
  if (typeof window === 'undefined') return;
  window.location.href = buildCheckoutUrl(baseUrl);
}

/**
 * Applies window.location.search parameters to all checkout links, forms,
 * iframes, and buttons with data-checkout-url inside a root node.
 */
export function applyParamsToCheckoutElements(root: ParentNode = document): void {
  if (typeof window === 'undefined') return;
  const currentParams = new URLSearchParams(window.location.search);
  if ([...currentParams.keys()].length === 0) return;

  // 1. Links (<a href>)
  root.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((anchor) => {
    const href = anchor.getAttribute('href') || '';
    if (isCheckoutUrl(href)) {
      const updated = buildCheckoutUrl(href);
      if (updated !== href) {
        anchor.setAttribute('href', updated);
      }
    }
  });

  // 2. Checkout iframes (<iframe src>)
  root.querySelectorAll<HTMLIFrameElement>('iframe[src]').forEach((iframe) => {
    const src = iframe.getAttribute('src') || '';
    if (isCheckoutUrl(src)) {
      const updated = buildCheckoutUrl(src);
      if (updated !== src) {
        iframe.setAttribute('src', updated);
      }
    }
  });

  // 3. Checkout forms (<form action>) + hidden inputs
  root.querySelectorAll<HTMLFormElement>('form[action]').forEach((form) => {
    const action = form.getAttribute('action') || '';
    if (!isCheckoutUrl(action)) return;

    const updated = buildCheckoutUrl(action);
    if (updated !== action) {
      form.setAttribute('action', updated);
    }

    currentParams.forEach((value, key) => {
      if (!form.querySelector(`input[name="${CSS.escape(key)}"]`)) {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value;
        form.appendChild(input);
      }
    });
  });

  // 4. Inline onclick buttons or elements with data-checkout-url
  root.querySelectorAll<HTMLElement>('[data-checkout-url]').forEach((el) => {
    const raw = el.getAttribute('data-checkout-url') || '';
    if (raw) {
      const updated = buildCheckoutUrl(raw);
      if (updated !== raw) {
        el.setAttribute('data-checkout-url', updated);
      }
    }
  });
}

let forwardingInitialized = false;

/**
 * Globally enforces forwarding of ALL window.location.search parameters across
 * checkout links, onclick redirects, forms, and iframes (including dynamically
 * rendered modals via MutationObserver).
 */
export function initCheckoutParamForwarding(): void {
  if (typeof window === 'undefined' || forwardingInitialized) return;
  forwardingInitialized = true;

  const runApply = () => applyParamsToCheckoutElements(document);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runApply, { once: true });
  } else {
    runApply();
  }

  // Re-apply dynamically whenever modals/components mount
  if (document.body && typeof MutationObserver !== 'undefined') {
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node instanceof HTMLElement) {
            applyParamsToCheckoutElements(node);
          }
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  // Capture-phase click safeguard for links & buttons right before navigation
  document.addEventListener(
    'click',
    (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest('a[href]');
      if (anchor instanceof HTMLAnchorElement) {
        const href = anchor.getAttribute('href') || '';
        if (isCheckoutUrl(href)) {
          const updated = buildCheckoutUrl(href);
          if (updated !== href) {
            anchor.setAttribute('href', updated);
          }
        }
      }

      const btn = target.closest('[data-checkout-url]');
      if (btn instanceof HTMLElement) {
        const raw = btn.getAttribute('data-checkout-url') || '';
        if (raw) {
          btn.setAttribute('data-checkout-url', buildCheckoutUrl(raw));
        }
      }
    },
    true
  );

  // Capture-phase submit safeguard for checkout forms
  document.addEventListener(
    'submit',
    (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      const action = form.getAttribute('action') || '';
      if (!isCheckoutUrl(action)) return;
      applyParamsToCheckoutElements(form.parentElement ?? document);
    },
    true
  );
}

export function scrollToPlans(): void {
  const el = document.getElementById('planos');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
