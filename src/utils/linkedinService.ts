/**
 * LinkedIn OAuth & Publishing Service Boundary (Prototype Simulation)
 *
 * This module defines the clean interface for future official LinkedIn API
 * integration using approved OAuth 2.0 flows and permissions:
 *   - openid, profile, email (member identity)
 *   - w_member_social (creating posts on behalf of the member with consent)
 *
 * IMPORTANT:
 * - No LinkedIn passwords are ever collected, transmitted, or stored.
 * - No unofficial scraping or browser automation is used.
 * - In this frontend prototype, network calls are simulated locally.
 */

import { APP_IMAGES } from '../data/sampleData';

export interface LinkedInProfile {
  name: string;
  email: string;
  headline: string;
  avatarUrl: string;
  profileHandle: string;
  connectedAt: string;
  scopes: string[];
  simulated: true;
}

export interface LinkedInPublishReceipt {
  simulatedPostId: string;
  publishedAt: string;
  authorName: string;
  simulated: true;
}

export const APPROVED_LINKEDIN_SCOPES = [
  { scope: 'openid · profile', label: 'Basic profile name & photo' },
  { scope: 'email', label: 'Primary email address' },
  { scope: 'w_member_social', label: 'Publish posts you explicitly approve' },
] as const;

export const SAMPLE_LINKEDIN_ACCOUNT: Omit<LinkedInProfile, 'connectedAt' | 'scopes' | 'simulated'> = {
  name: 'Maya Patel',
  email: 'maya.patel@studio-demo.com',
  headline: 'Product Designer & Content Creator · Sharing notes on UI craft & career growth',
  avatarUrl: APP_IMAGES.creatorAvatar,
  profileHandle: 'in/maya-patel-demo',
};

export function simulateLinkedInOAuthConnect(): Promise<LinkedInProfile> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({
        ...SAMPLE_LINKEDIN_ACCOUNT,
        connectedAt: new Date().toISOString(),
        scopes: ['openid', 'profile', 'email', 'w_member_social'],
        simulated: true,
      });
    }, 950);
  });
}

export function simulateLinkedInPublish(params: {
  authorName: string;
  content: string;
}): Promise<LinkedInPublishReceipt> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      const suffix = Math.random().toString(36).slice(2, 8).toUpperCase();
      resolve({
        simulatedPostId: `urn:li:share:DEMO-${suffix}`,
        publishedAt: new Date().toLocaleString([], {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        authorName: params.authorName,
        simulated: true,
      });
    }, 1050);
  });
}
