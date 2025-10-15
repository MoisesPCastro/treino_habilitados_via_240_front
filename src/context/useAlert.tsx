import type { ReactNode, JSX } from 'react';
import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { cn } from '../utils/cn';
type AlertType = 'success' | 'error' | 'info';

interface AlertState {
    message: string;
    type: AlertType;
    visible: boolean;
}

interface ConfirmationState {
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
    visible: boolean;
}

interface AlertContextType {
    showAlert: (message: string, type: AlertType, durationMs?: number) => void;
    showConfirm: (message: string, onConfirm: () => void) => void;
}


const AlertContext = createContext<AlertContextType | undefined>(undefined);

function AlertContainer({
    alertState,
    confirmationState,
}: {
    alertState: AlertState;
    confirmationState: ConfirmationState;
}): JSX.Element {
    const alertClasses = useMemo(() => {
        switch (alertState.type) {
            case 'success':
                return 'bg-green-500 border-green-600';
            case 'error':
                return 'bg-red-500 border-red-600';
            case 'info':
                return 'bg-blue-500 border-blue-600';
            default:
                return 'bg-gray-500 border-gray-600';
        }
    }, [alertState.type]);

    return (
        <div className="fixed top-0 right-0 p-4 z-50 pointer-events-none">
            {alertState.visible && (
                <div
                    className={cn(
                        'pointer-events-auto p-4 rounded-lg shadow-xl text-white border-l-4 transform transition-transform duration-300',
                        alertClasses,
                        alertState.visible ? 'translate-x-0' : 'translate-x-full'
                    )}
                >
                    <p className="font-semibold">{alertState.message}</p>
                </div>
            )}

            {confirmationState.visible && (
                <div
                    className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 pointer-events-auto"
                    onClick={confirmationState.onCancel}
                >
                    <div
                        className="bg-white p-6 rounded-lg shadow-2xl w-full max-w-sm"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <p className="text-lg font-semibold text-gray-800 mb-4">
                            {confirmationState.message}
                        </p>
                        <div className="flex justify-end space-x-3">
                            <button
                                onClick={confirmationState.onCancel}
                                className="px-4 py-2 text-gray-700 bg-gray-200 rounded hover:bg-gray-300 transition"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={confirmationState.onConfirm}
                                className="px-4 py-2 text-white bg-red-600 rounded hover:bg-red-700 transition"
                            >
                                Confirmar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}


export function AlertProvider({ children }: { children: ReactNode }): JSX.Element {
    const [alertState, setAlertState] = useState<AlertState>({
        message: '',
        type: 'info',
        visible: false,
    });

    const [confirmationState, setConfirmationState] = useState<ConfirmationState>({
        message: '',
        onConfirm: () => { },
        onCancel: () => { },
        visible: false,
    });

    const hideAll = useCallback(() => {
        setAlertState((prev) => ({ ...prev, visible: false }));
        setConfirmationState({
            message: '',
            onConfirm: () => { },
            onCancel: () => { },
            visible: false,
        });
    }, []);

    const showAlert = useCallback(
        (message: string, type: AlertType, durationMs: number = 3000) => {
            hideAll();
            setAlertState({ message, type, visible: true });
            setTimeout(() => {
                setAlertState((prev) => ({ ...prev, visible: false }));
            }, durationMs);
        },
        [hideAll]
    );

    const showConfirm = useCallback(
        (message: string, onConfirm: () => void) => {
            hideAll();

            const handleConfirm = () => {
                onConfirm();
                hideAll();
            };

            const handleCancel = () => {
                hideAll();
            };

            setConfirmationState({
                message,
                onConfirm: handleConfirm,
                onCancel: handleCancel,
                visible: true,
            });
        },
        [hideAll]
    );

    const contextValue = useMemo(
        () => ({ showAlert, showConfirm }),
        [showAlert, showConfirm]
    );

    return (
        <AlertContext.Provider value={contextValue}>
            {children}
            <AlertContainer
                alertState={alertState}
                confirmationState={confirmationState}
            />
        </AlertContext.Provider>
    );
}

export function useAlert(): AlertContextType {
    const context = useContext(AlertContext);
    if (context === undefined) {
        throw new Error('useAlert deve ser usado dentro de um AlertProvider');
    }
    return context;
}