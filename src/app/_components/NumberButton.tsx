type NumberButtonProps = {
  digit: string;
  onDigit: (digit: string) => void;
};

export function NumberButton({ digit, onDigit }: NumberButtonProps) {
  return (
    <div>
      <button
        type="button"
        onClick={() => {
          onDigit(digit);
        }}
      >
        {digit}
      </button>
    </div>
  );
}
