'use client';

import { motion } from 'framer-motion';
import { Paperclip, Send, ThumbsDown, ThumbsUp, X, Zap } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

import RobotImage from '@/assets/images/ai-assistant/robot.png';
import { useTranslation } from '@/hooks/use-translation';
import { askAssistant, type AssistantAttachment } from '@/services/ai-assistant.service';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  time: string;
  attachments?: AssistantAttachment[];
}

type MessageFeedback = 'like' | 'dislike';

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const getStoredPreference = (key: string, fallback: boolean) => {
  if (typeof window === 'undefined') return fallback;

  try {
    const stored = window.localStorage.getItem('portfolio-preferences');
    if (!stored) return fallback;
    const parsed = JSON.parse(stored);
    return parsed[key] ?? fallback;
  } catch {
    return fallback;
  }
};

export default function AIAssistantPage() {
  const { t } = useTranslation();
  const aiAssistantEnabled = getStoredPreference('aiAssistantEnabled', true);
  const contextAwareness = getStoredPreference('contextAwareness', true);

  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isAttachmentModalOpen, setIsAttachmentModalOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [attachmentError, setAttachmentError] = useState<string | null>(null);
  const [messageFeedback, setMessageFeedback] = useState<Record<string, MessageFeedback>>({});
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hi! I can answer questions about Ahmed Yassine Abbane's portfolio, skills, projects, experience, and career direction.",
      time: 'now',
    },
  ]);

  const sendPrompt = async (prompt?: string, attachmentsToSend: AssistantAttachment[] = []) => {
    if (!aiAssistantEnabled) {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          text: t('aiAssistantPage.disabledMessage'),
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      return;
    }

    const finalPrompt = (prompt ?? inputMessage).trim();
    if ((!finalPrompt && attachmentsToSend.length === 0) || isLoading) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMessageText =
      attachmentsToSend.length > 0
        ? `${finalPrompt || 'Attached file'} [${attachmentsToSend
            .map((attachment) => attachment.name ?? 'file')
            .join(', ')}]`
        : finalPrompt;

    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        role: 'user',
        text: userMessageText,
        time,
        attachments: attachmentsToSend,
      },
    ]);
    setInputMessage('');
    setSelectedFiles([]);
    setIsAttachmentModalOpen(false);
    setIsLoading(true);

    try {
      const response = await askAssistant(
        contextAwareness
          ? finalPrompt || 'Please review the attached file.'
          : `Answer generally without relying on portfolio context: ${finalPrompt || 'Please review the attached file.'}`,
        attachmentsToSend,
      );
      const reply = response?.data?.reply ?? t('aiAssistantPage.noAnswerMessage');
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          text: t('aiAssistantPage.unavailableMessage'),
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const convertFilesToAttachments = async (files: File[]) =>
    Promise.all(
      files.map(
        (file) =>
          new Promise<AssistantAttachment>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
              const result = typeof reader.result === 'string' ? reader.result : '';
              const data = result.includes(',') ? (result.split(',')[1] ?? '') : result;

              resolve({
                name: file.name,
                type: file.type.startsWith('image/')
                  ? 'image'
                  : file.type === 'application/pdf'
                    ? 'document'
                    : 'text',
                mimeType: file.type || 'application/octet-stream',
                data,
              });
            };
            reader.onerror = () => reject(new Error(`Failed to read file: ${file.name}`));
            reader.readAsDataURL(file);
          }),
      ),
    );

  const openAttachmentModal = (promptText?: string) => {
    setPendingPrompt(promptText ?? (inputMessage || null));
    setAttachmentError(null);
    setIsAttachmentModalOpen(true);
  };

  const handleMessageFeedback = (messageId: string, value: MessageFeedback) => {
    setMessageFeedback((previousFeedback) => {
      if (previousFeedback[messageId] === value) {
        const nextFeedback = { ...previousFeedback };
        delete nextFeedback[messageId];
        return nextFeedback;
      }

      return { ...previousFeedback, [messageId]: value };
    });
  };

  const handleFileSelection = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;

    const supportedTypes = [
      'application/pdf',
      'text/plain',
      'text/markdown',
      'text/csv',
      'application/json',
    ];
    const hasUnsupportedFile = files.some(
      (file) => !file.type.startsWith('image/') && !supportedTypes.includes(file.type),
    );

    if (hasUnsupportedFile) {
      setAttachmentError(t('aiAssistantPage.fileTypeError'));
      event.target.value = '';
      return;
    }

    if (files.some((file) => file.size > MAX_FILE_SIZE)) {
      setAttachmentError(t('aiAssistantPage.fileSizeError'));
      event.target.value = '';
      return;
    }

    setAttachmentError(null);
    setSelectedFiles(files);
    event.target.value = '';
  };

  return (
    <div className="font-inter flex h-full w-full flex-col overflow-y-auto select-none rounded-sm bg-background p-2.5 text-foreground shadow-gray-300 dark:shadow-[0_0_5px_rgba(255,255,255,0.015)] lg:overflow-hidden scrollbar-none sm:p-3.5">
      {isAttachmentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-xs border border-border bg-background p-4 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-inter text-sm font-bold text-foreground">
                {t('aiAssistantPage.attachFileTitle')}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setPendingPrompt(null);
                  setIsAttachmentModalOpen(false);
                }}
                className="rounded-xs bg-muted p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            </div>

            <div className="rounded-xs border border-dashed border-border bg-muted/30 p-4 text-center">
              <Paperclip className="mx-auto mb-2 size-6 text-primary" />
              <p className="font-inter text-xs text-muted-foreground">
                {t('aiAssistantPage.attachFileDesc')}
              </p>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <input
                type="file"
                accept=".pdf,.txt,.md,.csv,.json,image/*"
                onChange={handleFileSelection}
                className="font-inter w-full rounded-xs border border-border bg-muted/20 p-2 text-xs text-foreground file:mr-2 file:rounded-xs file:border-0 file:bg-primary file:px-2 file:py-1 file:text-[10px] file:font-bold file:text-primary-foreground"
              />

              {selectedFiles.length > 0 && (
                <div className="max-h-28 overflow-y-auto rounded-xs bg-muted/20 p-2 text-xs text-foreground">
                  {selectedFiles.map((file) => (
                    <div key={`${file.name}-${file.size}`} className="truncate py-1">
                      {file.name}
                    </div>
                  ))}
                </div>
              )}

              {attachmentError && (
                <p role="alert" className="font-inter text-xs text-destructive">
                  {attachmentError}
                </p>
              )}
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setPendingPrompt(null);
                  setIsAttachmentModalOpen(false);
                }}
                className="rounded-xs border border-border px-3 py-1.5 text-xs font-medium text-foreground"
              >
                {t('aiAssistantPage.cancel')}
              </button>
              <button
                type="button"
                onClick={async () => {
                  if (selectedFiles.length === 0) return;

                  try {
                    const attachments = await convertFilesToAttachments(selectedFiles);
                    const finalPrompt =
                      pendingPrompt || inputMessage || 'Please review the attached file.';
                    setPendingPrompt(null);
                    setIsAttachmentModalOpen(false);
                    await sendPrompt(finalPrompt, attachments);
                  } catch {
                    setAttachmentError(t('aiAssistantPage.fileReadError'));
                  }
                }}
                className="rounded-xs bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
                disabled={selectedFiles.length === 0 || isLoading}
              >
                {t('aiAssistantPage.sendWithFile')}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="font-inter flex flex-col lg:flex-row gap-3.5 w-full h-full p-1">
        {/* ================= LEFT MAIN CONTENT ================= */}
        <div className="flex-1 min-w-0 flex flex-col h-full gap-3 px-1">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex shrink-0 justify-between items-center gap-3 rounded-sm bg-background p-3 sm:p-4 shadow-gray-300 dark:shadow-[0_0_5px_rgba(255,255,255,0.015)]"
          >
            <div className="space-y-1 max-w-md">
              <span className="font-inter text-[10px] font-bold text-primary uppercase tracking-wider">
                {t('aiAssistantPage.badge')}
              </span>
              <h1 className="font-inter text-2xl sm:text-3xl font-black text-foreground tracking-tight uppercase leading-none">
                {t('aiAssistantPage.title')}
              </h1>
              <p className="font-inter text-[11px] font-normal leading-tight text-muted-foreground line-clamp-2">
                {t('aiAssistantPage.subtitle')}
              </p>

              <div className="flex items-center gap-1.5 pt-0.5">
                <span className="font-inter inline-flex items-center gap-1 px-2 py-0.5 rounded-xs bg-emerald-500/10 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {t('aiAssistantPage.statusOnline')}
                </span>
                <span className="font-inter inline-flex items-center gap-1 px-2 py-0.5 rounded-xs bg-violet-500/10 text-[10px] font-semibold text-violet-600 dark:text-violet-400">
                  {t('aiAssistantPage.statusReady')}
                </span>
              </div>
            </div>

            {/* Robot Image */}
            <div className="relative size-24 sm:size-28 shrink-0 rounded-sm bg-sky-500/10 p-1 flex items-center justify-center">
              <Image
                src={RobotImage}
                alt="AI Assistant Robot"
                width={100}
                height={100}
                priority
                className="object-contain drop-shadow-md hover:scale-105 transition-transform duration-300"
              />
            </div>
          </motion.div>

          {/* Chat Workspace Area */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="flex-1 min-h-[260px] flex flex-col justify-between rounded-sm bg-background p-3 shadow-gray-300 dark:shadow-[0_0_5px_rgba(255,255,255,0.015)]"
          >
            {/* Scrollable Message History */}
            <div className="flex-1 min-h-0 overflow-y-auto space-y-3 p-1.5 scrollbar-none">
              {messages.map((message) =>
                message.role === 'user' ? (
                  <div key={message.id} className="flex flex-col items-end gap-0.5">
                    <div className="font-inter rounded-xs bg-primary text-primary-foreground px-3 py-1.5 text-[11px] font-medium max-w-xs shadow-xs break-words">
                      {message.attachments
                        ?.filter((attachment) => attachment.type === 'image' && attachment.data)
                        .map((attachment, index) => (
                          <Image
                            key={`${attachment.name ?? 'image'}-${index}`}
                            src={`data:${attachment.mimeType ?? 'image/jpeg'};base64,${attachment.data}`}
                            alt={attachment.name ?? 'Attached image'}
                            width={220}
                            height={140}
                            sizes="220px"
                            unoptimized
                            className="mb-2 max-h-36 w-full rounded-xs object-contain"
                          />
                        ))}
                      {message.text}
                    </div>
                    <span className="font-inter text-[9px] text-muted-foreground px-1">
                      {message.time}
                    </span>
                  </div>
                ) : (
                  <div key={message.id} className="flex items-start gap-2.5">
                    <div className="size-7 rounded-xs bg-primary flex items-center justify-center text-primary-foreground shrink-0 mt-0.5 shadow-xs">
                      <Zap className="size-3.5 fill-current" />
                    </div>

                    <div className="flex-1 space-y-1.5 min-w-0">
                      <div className="rounded-xs bg-muted/40 p-3 shadow-gray-300 dark:shadow-[0_0_5px_rgba(255,255,255,0.015)] space-y-2">
                        <div className="font-inter text-[11px] text-foreground break-words [&_blockquote]:border-l-2 [&_blockquote]:border-primary/50 [&_blockquote]:pl-3 [&_blockquote]:text-muted-foreground [&_h1]:mb-2 [&_h1]:font-inter [&_h1]:text-base [&_h1]:font-bold [&_h2]:mb-2 [&_h2]:font-inter [&_h2]:text-sm [&_h2]:font-bold [&_h3]:mb-1 [&_h3]:font-inter [&_h3]:font-bold [&_h4]:font-inter [&_h4]:font-bold [&_h5]:font-inter [&_h5]:font-bold [&_h6]:font-inter [&_h6]:font-bold [&_li]:ml-4 [&_li]:list-disc [&_ol_li]:list-decimal [&_p]:mb-2 [&_p:last-child]:mb-0 [&_strong]:font-bold [&_ul]:mb-2">
                          <ReactMarkdown>{message.text}</ReactMarkdown>
                        </div>
                      </div>

                      <div className="flex items-center justify-between px-1">
                        <span className="font-inter text-[9px] text-muted-foreground">
                          {message.time}
                        </span>
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <button
                            type="button"
                            suppressHydrationWarning
                            aria-label={t('aiAssistantPage.ariaLike')}
                            aria-pressed={messageFeedback[message.id] === 'like'}
                            title={t('aiAssistantPage.ariaLike')}
                            onClick={() => handleMessageFeedback(message.id, 'like')}
                            className={`cursor-pointer transition-colors hover:text-foreground ${
                              messageFeedback[message.id] === 'like'
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : ''
                            }`}
                          >
                            <ThumbsUp
                              className="size-3"
                              fill={
                                messageFeedback[message.id] === 'like' ? 'currentColor' : 'none'
                              }
                            />
                          </button>
                          <button
                            type="button"
                            suppressHydrationWarning
                            aria-label={t('aiAssistantPage.ariaDislike')}
                            aria-pressed={messageFeedback[message.id] === 'dislike'}
                            title={t('aiAssistantPage.ariaDislike')}
                            onClick={() => handleMessageFeedback(message.id, 'dislike')}
                            className={`cursor-pointer transition-colors hover:text-foreground ${
                              messageFeedback[message.id] === 'dislike'
                                ? 'text-red-600 dark:text-red-400'
                                : ''
                            }`}
                          >
                            <ThumbsDown
                              className="size-3"
                              fill={
                                messageFeedback[message.id] === 'dislike' ? 'currentColor' : 'none'
                              }
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ),
              )}

              {isLoading && (
                <div className="flex items-start gap-2.5">
                  <div className="size-7 rounded-xs bg-primary flex items-center justify-center text-primary-foreground shrink-0 mt-0.5 shadow-xs">
                    <Zap className="size-3.5 fill-current" />
                  </div>
                  <div className="rounded-xs bg-muted/40 px-3 py-2 text-[11px] text-muted-foreground">
                    {t('aiAssistantPage.thinking')}
                  </div>
                </div>
              )}
            </div>

            {/* Input Bar */}
            <div className="pt-2 shrink-0 p-0.5">
              <div className="rounded-xs bg-muted/40 p-2 shadow-gray-300 dark:shadow-[0_0_5px_rgba(255,255,255,0.015)] space-y-1.5">
                <input
                  suppressHydrationWarning
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault();
                      void sendPrompt();
                    }
                  }}
                  placeholder={t('aiAssistantPage.inputPlaceholder')}
                  className="font-inter w-full bg-transparent text-[11px] text-foreground placeholder:text-muted-foreground focus:outline-none px-1"
                />

                <div className="flex items-center justify-end flex-wrap gap-1.5 pt-1.5">
                  <div className="flex items-center gap-1.5">
                    <button
                      suppressHydrationWarning
                      type="button"
                      onClick={() => openAttachmentModal(inputMessage || undefined)}
                      className="size-7 rounded-xs bg-background text-foreground hover:bg-muted transition-colors flex items-center justify-center cursor-pointer shadow-xs"
                    >
                      <Paperclip className="size-3.5" />
                    </button>
                    <button
                      suppressHydrationWarning
                      type="button"
                      onClick={() => void sendPrompt()}
                      disabled={isLoading}
                      className="size-7 rounded-xs bg-primary text-primary-foreground hover:opacity-90 active:scale-95 flex items-center justify-center transition-all cursor-pointer shadow-xs disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Send className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
