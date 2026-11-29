import { useState } from 'react';
import { sendEmail } from '../../lib/email';

interface ContactSectionProps {
    isDarkMode: boolean;
}

export const ContactSection = ({ isDarkMode }: ContactSectionProps) => {
    const [form, setForm] = useState({
        email: '',
        message: '',
    });
    const [isSending, setIsSending] = useState(false);

    const handleSubmit = async () => {
        if (!form.email || !form.message) return;

        setIsSending(true);

        try {
            await sendEmail({
                subject: `${form.email}: te envió un mensaje`,
                description: form.message,
            });
            setForm({ email: '', message: '' });
            alert('Mensaje enviado correctamente');
        } catch (error) {
            console.error('Error sending email:', error);
            alert('Error al enviar el mensaje');
        } finally {
            setIsSending(false);
        }
    };

    return (
        <section
            id="contacto"
            className="min-h-screen grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center max-w-[1200px] mx-auto px-6 md:px-12 py-24 md:py-0"
        >
            {/* Left - Info */}
            <div>
                <h2
                    className={`font-extrabold tracking-[5px] mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}
                    style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
                >
                    CONTACTO
                </h2>
                <p className={`text-sm leading-[1.8] mb-10 max-w-[400px] ${isDarkMode ? 'text-[#666]' : 'text-gray-400'}`}>
                    Soy un desarrollador fullstack con mas de 6 años de
                    experiencia, especializado en backend con .NET y la
                    arquitectura de APIs REST para sistemas empresariales. Estoy
                    listo para hacer realidad tu proximo proyecto.
                </p>
                <div className="flex flex-col gap-6">
                    <div>
                        <h4 className={`text-sm font-bold tracking-[1px] mb-0.5 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            LinkedIn
                        </h4>
                        <a
                            href="https://www.linkedin.com/in/leonardo-burgos-diaz/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`text-xs transition-colors duration-300 ${isDarkMode ? 'text-[#666] hover:text-white' : 'text-gray-400 hover:text-gray-900'}`}
                        >
                            linkedin.com/in/leonardo-burgos-diaz
                        </a>
                    </div>
                    <div>
                        <h4 className={`text-sm font-bold tracking-[1px] mb-0.5 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            GitHub
                        </h4>
                        <a
                            href="https://github.com/leonardoburgosd"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`text-xs transition-colors duration-300 ${isDarkMode ? 'text-[#666] hover:text-white' : 'text-gray-400 hover:text-gray-900'}`}
                        >
                            github.com/leonardoburgosd
                        </a>
                    </div>
                </div>
            </div>

            {/* Right - Form */}
            <div
                className={`rounded-lg p-8 md:p-10 ${
                    isDarkMode
                        ? 'bg-[#141414] border border-white/[0.05]'
                        : 'bg-gray-50 border border-gray-200'
                }`}
            >
                <h3 className={`text-xl font-extrabold tracking-[4px] mb-10 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    FORMULARIO DE CONTACTO
                </h3>
                <form
                    className="space-y-8"
                    onSubmit={(event) => {
                        event.preventDefault();
                        void handleSubmit();
                    }}
                >
                    <div>
                        <input
                            type="email"
                            placeholder="Correo"
                            required
                            value={form.email}
                            onChange={(event) => setForm({ ...form, email: event.target.value })}
                            className={`w-full pb-3 bg-transparent border-b outline-none text-sm ${
                                isDarkMode
                                    ? 'border-white/10 text-white placeholder-[#555] focus:border-white/40'
                                    : 'border-gray-300 text-gray-900 placeholder-gray-400 focus:border-gray-600'
                            }`}
                        />
                    </div>
                    <div>
                        <textarea
                            placeholder="Mensaje"
                            required
                            value={form.message}
                            onChange={(event) => setForm({ ...form, message: event.target.value })}
                            className={`w-full pb-3 bg-transparent border-b outline-none text-sm resize-none overflow-hidden ${
                                isDarkMode
                                    ? 'border-white/10 text-white placeholder-[#555] focus:border-white/40'
                                    : 'border-gray-300 text-gray-900 placeholder-gray-400 focus:border-gray-600'
                            }`}
                            rows={4}
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isSending}
                        className={`mt-4 w-full text-[0.65rem] font-semibold tracking-[3px] py-4 rounded-[3px] transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                            isDarkMode
                                ? 'text-white border border-white/15 hover:bg-white hover:text-[#0a0a0a]'
                                : 'text-gray-900 border border-gray-300 hover:bg-gray-900 hover:text-white'
                        }`}
                    >
                        {isSending ? 'ENVIANDO...' : 'ENVIAR MENSAJE'}
                    </button>
                </form>
            </div>
        </section>
    );
};
