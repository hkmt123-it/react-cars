function Card(params) {
  return (
    <div>
      <div className="border border-[#ccc] p-2.5">
        <div>
          <img alt="" src={params.img} className="w-full h-50 object-cover" />
          <h2>{params.title}</h2>
        </div>
      </div>
      <p className="text-center font-bold">Price: {params.price} $</p>
    </div>
  );
}


export default Card;