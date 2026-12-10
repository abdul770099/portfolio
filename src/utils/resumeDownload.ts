import { PROFILE } from '../data/portfolioData';

export type ResumeCheckResult =
  | { status: 'downloaded' }
  | { status: 'missing'; message: string };

/**
 * Checks whether /resume/Abdul_Wahhab_Resume.pdf exists as an actual PDF
 * (preventing Vite's SPA fallback from downloading index.html as a broken PDF).
 */
export async function triggerResumeDownload(): Promise<ResumeCheckResult> {
  try {
    const response = await fetch(PROFILE.resumePath, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';

    if (response.ok && contentType.toLowerCase().includes('application/pdf')) {
      const link = document.createElement('a');
      link.href = PROFILE.resumePath;
      link.download = 'Abdul_Wahhab_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return { status: 'downloaded' };
    }

    return {
      status: 'missing',
      message: `Resume PDF not found yet. Add your file at ${PROFILE.resumeLocationNote} to enable direct download.`,
    };
  } catch {
    return {
      status: 'missing',
      message: `Unable to locate the PDF file. Ensure it is placed at ${PROFILE.resumeLocationNote}.`,
    };
  }
}
