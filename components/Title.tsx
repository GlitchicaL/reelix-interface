interface TitleProps {
  text: string;
}

function Title({ text }: TitleProps) {
  return (
    <h1 className="text-2xl font-kumbh text-white">
      {text}
    </h1>
  );
}

export default Title;