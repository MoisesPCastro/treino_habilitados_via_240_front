import React, { type FC , useState, useEffect } from 'react';
import { WhatsAppButton } from '../enviarMsgWatsap';

interface WhatsAppSenderModalProps {
    isOpen: boolean;
    onClose: () => void;
    alunoNome: string;
    alunoTelefone: string;
}

const formatPhone = (value: string) => {
    if (!value) return value;
    const cleanValue = value.replace(/\D/g, '').substring(0, 11);
    const length = cleanValue.length;

    if (length <= 2) return `(${cleanValue}`;
    if (length <= 7) return `(${cleanValue.substring(0, 2)}) ${cleanValue.substring(2)}`;
    if (length <= 11) return `(${cleanValue.substring(0, 2)}) ${cleanValue.substring(2, 7)}-${cleanValue.substring(7, 11)}`;
    return `(${cleanValue.substring(0, 2)}) ${cleanValue.substring(2, 7)}-${cleanValue.substring(7, 11)}`;
};

export const WhatsAppSenderModal: FC<WhatsAppSenderModalProps> = ({
    isOpen,
    onClose,
    alunoNome,
    alunoTelefone,
}) => {
    const schoolName = 'Treinamento para Habilitados Via 240';

    const initialMessage = `Olá, ${alunoNome}! Sou do ${schoolName}. Estamos entrando em contato... `;
    const [customMessage, setCustomMessage] = useState(initialMessage);
    const [isPhone, setIsPhone] = useState(formatPhone(alunoTelefone || ''));

    useEffect(() => {
        if (isOpen) {
            setIsPhone(formatPhone(alunoTelefone || ''));
            setCustomMessage(initialMessage);
        }
    }, [isOpen, alunoTelefone]);


    if (!isOpen) return null;

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formattedValue = formatPhone(e.target.value);
        setIsPhone(formattedValue);
    };

    const handleClose = () => {
        onClose();
    }


    const cleanPhoneForValidation = isPhone.replace(/\D/g, '');
    const isPhoneValid = cleanPhoneForValidation.length === 11;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[100] p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full relative p-6 transform transition-all scale-100 duration-300">

                <div className="border-b pb-3 mb-4 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-gray-800">
                        💬 Enviar Mensagem para {alunoNome}
                    </h2>
                    <button onClick={handleClose} className="text-gray-500 hover:text-gray-900 text-2xl leading-none">
                        &times;
                    </button>
                </div>

                <div className="space-y-4">

                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                            Telefone do Aluno (editável)
                        </label>
                        <input
                            id="phone"
                            type="tel"
                            value={isPhone}
                            onChange={handlePhoneChange}
                            className={`w-full border ${isPhoneValid || cleanPhoneForValidation.length === 0 ? 'border-gray-300' : 'border-red-500'} rounded-lg p-3 focus:ring-blue-500 focus:border-blue-500 transition duration-150`}
                            placeholder="(00) 00000-0000"
                            maxLength={15}
                        />
                        {!isPhoneValid && cleanPhoneForValidation.length > 0 && (
                            <p className="text-red-500 text-xs mt-1">O telefone deve ter 11 dígitos (DDD + 9 dígitos).</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                            Mensagem a ser enviada
                        </label>
                        <textarea
                            id="message"
                            rows={6}
                            value={customMessage}
                            onChange={(e) => setCustomMessage(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg p-3 resize-none focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                            placeholder="Digite a mensagem que será pré-preenchida no WhatsApp..."
                        />
                    </div>
                </div>


                <div className="flex justify-end gap-3 mt-6">
                    <button
                        onClick={handleClose}
                        className="py-2 px-4 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 font-medium transition"
                    >
                        Cancelar
                    </button>

                    <WhatsAppButton
                        phoneNumber={isPhone}
                        message={customMessage}
                        buttonText="Abrir WhatsApp"
                        showIcon={false}
                        className="flex-grow sm:flex-grow-0"
                        disabled={!isPhoneValid}
                        onClick={handleClose}
                    />
                </div>
            </div>
        </div>
    );
};



