import { type FC  } from 'react';
import { cn } from '../utils/cn';
import { WhatsAppIcon } from './icons';

const PHONE_MASTER = import.meta.env.VITE_API_TELEFONE_ESCOLA;

interface WhatsAppButtonProps {
    phoneNumber: string;
    message: string;
    buttonText?: string;
    showIcon?: boolean;
    className?: string;
    useMasterPhone?: boolean;
    disabled?: boolean;
    onClick?: () => void;
}


function isMobileDevice(): boolean {
    return /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i
        .test(navigator.userAgent);
}

export const WhatsAppButton: FC<WhatsAppButtonProps> = ({
    phoneNumber,
    message,
    buttonText = 'Enviar via WhatsApp',
    showIcon = true,
    className = '',
    useMasterPhone = false,
    disabled = false,
    onClick
}) => {

    const cleanPhone = (num: string) => num ? num.replace(/\D/g, '') : '';
    const targetPhone = useMasterPhone ? cleanPhone(PHONE_MASTER) : cleanPhone(phoneNumber);
    const handleOpenWhatsApp = () => {
        if (disabled) return;

        if (!targetPhone || targetPhone.length < 10) {
            console.error('Número de telefone inválido.');
            return;
        }

        const mensagemUrl = encodeURIComponent(message);
        const isMobile = isMobileDevice();

        const baseUrl = isMobile
            ? `https://api.whatsapp.com/send?phone=${targetPhone}&text=${mensagemUrl}`
            : `https://web.whatsapp.com/send?phone=${targetPhone}&text=${mensagemUrl}`;

        window.open(baseUrl, 'whatsapp_chat_sender');

        if (onClick) {
            onClick();
        }
    };


    const isDisabled = disabled || !targetPhone || targetPhone.length < 10;

    return (
        <button
            onClick={handleOpenWhatsApp}
            className={cn(
                'flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-semibold transition whitespace-nowrap',
                isDisabled ? 'bg-gray-400 text-gray-700 cursor-not-allowed' : 'bg-green-500 hover:bg-green-600 text-white shadow-md',
                className
            )}
            disabled={isDisabled}
            title={targetPhone ? `Enviar mensagem para ${targetPhone}` : 'Telefone não disponível ou inválido'}
        >
            {showIcon && (
                <WhatsAppIcon className="w-5 h-5" />
            )}
            {buttonText}
        </button>
    );
};

