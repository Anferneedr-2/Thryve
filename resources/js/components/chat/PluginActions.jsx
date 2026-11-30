import { useState } from 'react';
import { send } from '../../lib/api';
import { Button } from '../ui/Button';
import Icon from '../Icon';

const show = (v) => (typeof v === 'string' ? v : JSON.stringify(v, null, 2));
const plain = (text) => (text ?? '').replace(/\*\*/g, '');
const people = (v) => (Array.isArray(v) ? v.join(', ') : typeof v === 'string' ? v : '');

/** An email the AI wants to save as a draft or send: it is shown as the email itself, so the person reads exactly what goes out. */
const emailOf = (a) => {
    const args = a.arguments ?? {};
    const body = args.body ?? args.body_preview ?? args.text ?? (typeof args.htmlBody === 'string' ? args.htmlBody.replace(/<br\s*\/?>|<\/p>/gi, '\n').replace(/<[^>]+>/g, '') : undefined);
    if (a.app !== 'Gmail' || (args.subject === undefined && body === undefined)) return null;
    const sending = /send/.test(a.tool ?? '');
    return { sending, to: people(args.to), cc: people(args.cc), bcc: people(args.bcc), subject: typeof args.subject === 'string' ? args.subject : '', body: typeof body === 'string' ? body : '' };
};

function EmailCard({ a, mail, busy, decide }) {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        try { await navigator.clipboard.writeText(mail.body); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* clipboard blocked */ }
    };
    const rows = [['To', mail.to], ['Cc', mail.cc], ['Bcc', mail.bcc]].filter(([, v]) => v);
    return (
        <div className="cw-approval cw-email">
            <div className="cw-email-head">
                <span className="cw-email-badge"><Icon name="mail" />{mail.sending ? 'Ready to send' : 'Email draft'}</span>
                <span className="cw-email-app">Gmail · waiting for you</span>
            </div>
            <div className="cw-email-paper">
                <dl className="cw-email-fields">
                    {rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                    <div><dt>Subject</dt><dd className="cw-email-subject">{mail.subject || '(no subject)'}</dd></div>
                </dl>
                <div className="cw-email-body" tabIndex={0} aria-label="Email text">{mail.body || '(no text)'}</div>
                {mail.body && (
                    <button type="button" className="cw-email-copy" onClick={copy} aria-label={copied ? 'Email text copied' : 'Copy email text'}>
                        <Icon name={copied ? 'check' : 'copy'} /><span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                )}
            </div>
            <p className="cw-email-note">{mail.sending ? 'Nothing is sent until you choose Send.' : 'This saves a draft in your Gmail. Nothing is sent.'}</p>
            <div className="cw-approval-btns">
                <Button variant="primary" size="sm" disabled={busy} onClick={() => decide(a, 'approve')}>{busy ? 'Working...' : mail.sending ? 'Send email' : 'Save draft'}</Button>
                <Button size="sm" disabled={busy} onClick={() => decide(a, 'deny')}>{mail.sending ? "Don't send" : "Don't save"}</Button>
            </div>
        </div>
    );
}

/**
 * What waits for the person: changes the AI wants to make, and an app's own permission question before it shows something
 * (Google asks before an agent reads mail other people sent). Nothing happens until the person answers.
 */
export default function PluginActions({ actions, onDecided, onError }) {
    const [busy, setBusy] = useState(null);
    const decide = async (a, verb, body) => {
        setBusy(a.id);
        try { onDecided(a, await send('POST', `/plugin-actions/${a.id}/${verb}`, body)); } catch (err) { onError(err, a); }
        setBusy(null);
    };
    if (!actions?.length) return null;
    return (
        <div className="cw-approvals" role="region" aria-label="Waiting for your answer">
            {actions.map((a) => (a.kind === 'access' ? (
                <div key={a.id} className="cw-approval">
                    <p className="cw-approval-title"><strong>{a.app ?? 'App'} asks for your permission</strong></p>
                    <p>{plain(a.message ?? a.summary)}</p>
                    <div className="cw-approval-btns">
                        {(a.choices ?? []).map((c, i) => (
                            <Button key={c.value} variant={i === 0 ? 'primary' : undefined} size="sm" disabled={busy === a.id} onClick={() => decide(a, 'approve', { choice: c.value })}>
                                {busy === a.id ? 'Working...' : c.label}
                            </Button>
                        ))}
                        <Button size="sm" disabled={busy === a.id} onClick={() => decide(a, 'deny')}>Don&apos;t allow</Button>
                    </div>
                </div>
            ) : emailOf(a) ? (
                <EmailCard key={a.id} a={a} mail={emailOf(a)} busy={busy === a.id} decide={decide} />
            ) : (
                <div key={a.id} className="cw-approval">
                    <p className="cw-approval-title"><strong>{a.app ?? 'App'} change waiting for you</strong></p>
                    <p>{a.summary}</p>
                    <details>
                        <summary>Details</summary>
                        <dl>{Object.entries(a.arguments ?? {}).filter(([k]) => !k.startsWith('_')).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{show(v)}</dd></div>)}</dl>
                    </details>
                    <div className="cw-approval-btns">
                        <Button variant="primary" size="sm" disabled={busy === a.id} onClick={() => decide(a, 'approve')}>{busy === a.id ? 'Working...' : 'Approve'}</Button>
                        <Button size="sm" disabled={busy === a.id} onClick={() => decide(a, 'deny')}>Deny</Button>
                    </div>
                </div>
            )))}
        </div>
    );
}
