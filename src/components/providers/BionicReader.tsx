"use client";

import React, { useEffect } from 'react';

export function BionicReader({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const bionicifyTextNode = (node: Node) => {
      const text = node.nodeValue || '';
      if (text.trim() === '') return;

      const parent = node.parentNode;
      if (parent) {
        const parentName = parent.nodeName.toLowerCase();
        // Skip technical, input, or code nodes
        if (['script', 'style', 'code', 'pre', 'textarea', 'input', 'button', 'noscript'].includes(parentName)) {
          return;
        }

        const newText = text.replace(/([a-zA-Z0-9])/g, (match, p1, offset, string) => {
          const prevChar = offset > 0 ? string.charAt(offset - 1) : '';
          if (!prevChar.match(/[a-zA-Z0-9]/)) {
            return match.toUpperCase();
          }
          return match;
        });

        if (node.nodeValue !== newText) {
          node.nodeValue = newText;
        }
      }
    };

    const walk = (node: Node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        bionicifyTextNode(node);
      } else {
        const childrenArr = Array.from(node.childNodes);
        for (const child of childrenArr) {
          walk(child);
        }
      }
    };

    // Initial pass of the body
    walk(document.body);

    // Observe mutations to handle route updates and dynamic DOM updates
    const observer = new MutationObserver((mutations) => {
      observer.disconnect(); // Disable temporarily to prevent loop during edit
      for (const mutation of mutations) {
        if (mutation.addedNodes) {
          mutation.addedNodes.forEach((node) => {
            walk(node);
          });
        }
      }
      observer.observe(document.body, { childList: true, subtree: true });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
    };
  }, []);

  return <>{children}</>;
}
