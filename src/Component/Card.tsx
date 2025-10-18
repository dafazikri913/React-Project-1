interface CardProps {
  number: string;
}

const Card = ({ number }: CardProps) => {
  return (
    <div className="text-purple-600 text-xl font-bold p-2 transition-transform duration-300 ease-in-out hover:scale-110">
      {number}
    </div>
  );
};

export default Card;
