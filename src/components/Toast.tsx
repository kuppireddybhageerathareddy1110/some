type ToastProps = {
  message: string;
  isVisible: boolean;
};

export default function Toast({ message, isVisible }: ToastProps) {
  return <div className={`toast ${isVisible ? 'show' : ''}`}>{message}</div>;
}
