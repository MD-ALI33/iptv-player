import { useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, MessageCircle, RefreshCw, Wrench } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { SeoHead } from '@/components/SeoHead';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY } from '@/data/siteData';

interface FormErrors {
  name?: string;
  deviceModel?: string;
  message?: string;
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('New subscription');
  const [devices, setDevices] = useState('1');
  const [deviceModel, setDeviceModel] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!deviceModel.trim() || deviceModel.trim().length < 2) {
      nextErrors.deviceModel = 'Please enter your device model (e.g. Fire TV Stick 4K, Samsung TV).';
    }
    if (!message.trim() || message.trim().length < 8) {
      nextErrors.message = 'Please describe what you need help with (at least 8 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setPreparedUrl(null);
      return;
    }

    const formatted = `Hi, my name is ${name.trim()}.\nTopic: ${topic}\nSimultaneous devices: ${devices}\nDevice model: ${deviceModel.trim()}\nDetails: ${message.trim()}`;
    setPreparedUrl(buildWhatsAppUrl(formatted));
  };

  return (
    <Layout>
      <SeoHead
        title="USA IPTV Hub Support | WhatsApp"
        description="Contact USA IPTV Hub on WhatsApp for new subscriptions, plan renewals, or device and playback help."
      />

      <section className="bg-[#05080d] py-12 md:py-16 border-b border-[#182233]">
        <div className="wrap">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#72a9ff]">
            Support · WhatsApp {WHATSAPP_DISPLAY}
          </span>
          <h1 className="mt-2 text-[32px] md:text-[44px] font-extrabold leading-[1.15] text-white">
            Talk directly with USA IPTV Hub
          </h1>
          <p className="mt-3 max-w-[680px] text-[15px] leading-[1.7] text-[#a8b0bf]">
            We handle all new subscriptions, trials, renewals, and technical setup directly on
            WhatsApp. Keep your account passwords and payment-card details private.
          </p>

          {/* 3 Support Cards */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            <a
              href={buildWhatsAppUrl('Hi, I would like to start a new USA IPTV Hub subscription.')}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[8px] border border-[#253145] bg-[#0c111b] p-6 transition hover:-translate-y-1 hover:border-[#428cff]"
            >
              <MessageCircle className="h-6 w-6 text-[#51be80]" />
              <h2 className="mt-4 text-[19px] font-extrabold text-white">New subscriptions</h2>
              <p className="mt-2 text-[14px] leading-[1.7] text-[#a8b0bf]">
                Request a trial, confirm channels, or start a 1, 3, 6, or 12-month plan for 1–5
                simultaneous devices.
              </p>
              <span className="mt-4 inline-block text-[13px] font-bold text-[#72a9ff] group-hover:text-white">
                Message on WhatsApp →
              </span>
            </a>

            <a
              href={buildWhatsAppUrl('Hi, I would like to renew my existing USA IPTV Hub plan. Order Ref: ')}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[8px] border border-[#253145] bg-[#0c111b] p-6 transition hover:-translate-y-1 hover:border-[#428cff]"
            >
              <RefreshCw className="h-6 w-6 text-[#4ea1ff]" />
              <h2 className="mt-4 text-[19px] font-extrabold text-white">Renew your plan</h2>
              <p className="mt-2 text-[14px] leading-[1.7] text-[#a8b0bf]">
                Keep your order reference handy so our team can extend your current subscription
                without interrupting setup.
              </p>
              <span className="mt-4 inline-block text-[13px] font-bold text-[#72a9ff] group-hover:text-white">
                Renew via WhatsApp →
              </span>
            </a>

            <a
              href={buildWhatsAppUrl('Hi, I need device or playback help. Device model: ')}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[8px] border border-[#253145] bg-[#0c111b] p-6 transition hover:-translate-y-1 hover:border-[#428cff]"
            >
              <Wrench className="h-6 w-6 text-[#f0ca72]" />
              <h2 className="mt-4 text-[19px] font-extrabold text-white">Device and playback help</h2>
              <p className="mt-2 text-[14px] leading-[1.7] text-[#a8b0bf]">
                Share your device model, player app, and what changed. Do not include your password.
              </p>
              <span className="mt-4 inline-block text-[13px] font-bold text-[#72a9ff] group-hover:text-white">
                Get playback help →
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Validated WhatsApp Inquiry Form */}
      <section className="bg-[#050608] py-12 md:py-16">
        <div className="wrap max-w-[760px]">
          <div className="rounded-[8px] border border-[#253145] bg-[#0b1018] p-6 md:p-8">
            <h2 className="text-[24px] font-extrabold text-white">
              Prepare a support or trial message
            </h2>
            <p className="mt-2 text-[14px] text-[#a8b0bf]">
              Fill out your setup details below to generate a pre-filled WhatsApp message for our
              team. No payment is processed on this website.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-[13px] font-bold text-[#dce5f4]">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Johnson"
                    className="mt-1.5 w-full rounded-[7px] border border-[#253145] bg-[#070a10] px-3.5 py-2.5 text-[14px] text-white placeholder-[#69758a] focus:border-[#428cff] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-[12px] font-semibold text-[#ff7b7b]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-[13px] font-bold text-[#dce5f4]">
                    Inquiry type
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-[7px] border border-[#253145] bg-[#070a10] px-3.5 py-2.5 text-[14px] text-white focus:border-[#428cff] focus:outline-none"
                  >
                    <option value="New subscription">New subscription</option>
                    <option value="Free trial request">Free trial request</option>
                    <option value="Renew existing plan">Renew existing plan</option>
                    <option value="Device & playback help">Device &amp; playback help</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-devices" className="block text-[13px] font-bold text-[#dce5f4]">
                    Simultaneous screens
                  </label>
                  <select
                    id="contact-devices"
                    value={devices}
                    onChange={(e) => setDevices(e.target.value)}
                    className="mt-1.5 w-full rounded-[7px] border border-[#253145] bg-[#070a10] px-3.5 py-2.5 text-[14px] text-white focus:border-[#428cff] focus:outline-none"
                  >
                    <option value="1">1 simultaneous device</option>
                    <option value="2">2 simultaneous devices</option>
                    <option value="3">3 simultaneous devices</option>
                    <option value="4">4 simultaneous devices</option>
                    <option value="5">5 simultaneous devices</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-model" className="block text-[13px] font-bold text-[#dce5f4]">
                    Device model
                  </label>
                  <input
                    id="contact-model"
                    type="text"
                    value={deviceModel}
                    onChange={(e) => setDeviceModel(e.target.value)}
                    placeholder="e.g. Fire TV Stick 4K, Samsung Q80"
                    className="mt-1.5 w-full rounded-[7px] border border-[#253145] bg-[#070a10] px-3.5 py-2.5 text-[14px] text-white placeholder-[#69758a] focus:border-[#428cff] focus:outline-none"
                  />
                  {errors.deviceModel && (
                    <p className="mt-1.5 text-[12px] font-semibold text-[#ff7b7b]">
                      {errors.deviceModel}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[13px] font-bold text-[#dce5f4]">
                  Channels, player app, or question
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us which channels or setup help you need (do not include passwords)..."
                  className="mt-1.5 w-full rounded-[7px] border border-[#253145] bg-[#070a10] px-3.5 py-2.5 text-[14px] text-white placeholder-[#69758a] focus:border-[#428cff] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-[12px] font-semibold text-[#ff7b7b]">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="btn-sheen inline-flex items-center justify-center rounded-[7px] bg-gradient-to-r from-[#0862f5] to-[#258cff] px-6 py-3.5 text-[14px] font-bold text-white"
              >
                Prepare WhatsApp Message
              </button>
            </form>

            {preparedUrl && (
              <div className="mt-6 rounded-[7px] border border-[#51be80]/60 bg-[#078644]/15 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#51be80]" />
                  <div>
                    <p className="text-[14px] font-bold text-white">
                      Your message is ready to send on WhatsApp
                    </p>
                    <p className="mt-1 text-[13px] text-[#dce5f4]">
                      Click below to open WhatsApp with your details pre-filled. Our team will
                      confirm availability and setup before any order is placed.
                    </p>
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 rounded-[7px] bg-[#078644] px-4 py-2.5 text-[13px] font-bold text-white hover:bg-[#096e3c]"
                    >
                      <span>Open WhatsApp ({WHATSAPP_DISPLAY})</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
