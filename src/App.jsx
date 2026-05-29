import Card from "./Card";

function App() {
  return (
    <>
      <h1 className="text-size-10 font-bold text-center">CARS</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7.5 max-w-330 mx-auto mt-10 w-[80%]">
        <Card
          title=" Mercedes S 63 AMG, 4.0 L, 2023 il, 12 850 km"
          img="https://turbo.azstatic.com/uploads/full/2026%2F04%2F13%2F12%2F16%2F24%2F09b5f732-32da-48a2-8e8c-99f91a5455d4%2F43929_oNyNTuCgta448uKjLlxBcA.jpg"
          price={200000}
        />
        <Card
          title=" Porsche 911 GT3, 4.0 L, 2024 il, 2000 km"
          img="https://turbo.azstatic.com/uploads/full/2025%2F10%2F02%2F13%2F41%2F02%2F560381e1-239a-4b95-b035-21bd3f86a98d%2F37302_ksBAd98Yipnr_0BzNr1yHg.jpg"
          price={250000}
        />
        <Card
          title="Mercedes-Maybach S 500 4MATIC, 4.7 L, 2015 il, 159 000 km"
          img="https://turbo.azstatic.com/uploads/full/2026%2F02%2F23%2F16%2F18%2F04%2F41c389c5-3e30-41eb-9d57-81bf59b19c74%2F9207_3vuUEoYfQmIHdUB-jF0yEA.jpg"
          price={70000}
        />
        <Card
          title="Audi RS7, 4.0 L, 2023 il, 10 900 km"
          img="https://turbo.azstatic.com/uploads/full/2026%2F05%2F02%2F14%2F17%2F26%2F5ac9ce06-286d-4aa8-8588-41ceccde1a2d%2F91748_CKP16ieaHmn5a0ohmzrVSg.jpg"
          price={100000}
        />
        <Card
          title="Aston Martin DBX, 4.0 L, 2023 il, 900 km"
          img="https://turbo.azstatic.com/uploads/full/2026%2F02%2F09%2F23%2F45%2F46%2F6a31f4e5-c405-439e-b476-246082cf3e08%2F24710_5uxMGUz4R3xm2bQP7LPbsA.jpg"
          price={310000}
        />
        <Card
          title="Land Rover Range Rover, 3.0 L, 2025 il, yeni"
          img="https://turbo.azstatic.com/uploads/full/2026%2F04%2F03%2F17%2F53%2F23%2Fc80542c0-d8eb-4173-ab94-b438ccdcce2a%2F77824_hyB4FPRRkuFWwfrbggQCgA.jpg"
          price={240000}
        />
        <Card
          title="Rolls-Royce Spectre, 2024 il, 7 800 km"
          img="https://turbo.azstatic.com/uploads/full/2026%2F03%2F27%2F19%2F17%2F31%2F0daf40d2-0bb6-4ba0-9e13-8de65f3698f5%2F73428_2EjmilNcOaHuZ07ZofIm9A.jpg"
          price={500000}
        />
        <Card
          title="Lamborghini Urus, 4.0 L, 2019 il, 25 000 km"
          img="https://turbo.azstatic.com/uploads/full/2025%2F03%2F13%2F23%2F55%2F42%2Fcbe9571c-a3e2-4104-bb78-a8f34f8f17d6%2F1957_PTAk9XsjQ8he6mTnwxv8JQ.jpg"
          price={270000}
        />
        <Card
          title="Ferrari Purosangue, 6.5 L, 2025 il, yeni"
          img="https://turbo.azstatic.com/uploads/full/2026%2F05%2F15%2F16%2F28%2F41%2Fd198ee5f-6a32-4c6f-8838-70f4b61f29d8%2F32823_w7vewup9aIKxnFA7Btl80w.jpg"
          price={1355000}
        />
        <Card
          title="Bentley Flying Spur, 4.0 L, 2025 il, yeni"
          img="https://turbo.azstatic.com/uploads/full/2025%2F07%2F03%2F14%2F34%2F13%2Fc35ada4a-9d33-4874-8c56-5885b1941d05%2F4513_SdFmiiX51JZHxZnCDO0xMg.jpg"
          price={459000}
        />
        <Card
          title="Kia K5, 2.5 L, 2024 il, yeni"
          img="https://turbo.azstatic.com/uploads/full/2024%2F11%2F28%2F15%2F06%2F32%2Fbaeb509f-c6f1-43a4-9230-687b0ef3ac45%2F67900_VsfyEqu9G0cxtdUTwCN1tQ.jpg"
          price={30500}
        />
        <Card
          title="Lexus LX 600, 3.5 L, 2026 il, yeni"
          img="https://turbo.azstatic.com/uploads/full/2026%2F04%2F10%2F15%2F18%2F17%2Fc3d71f6e-7071-4c1f-a507-e81c47d22e5c%2F34715_-rKveNxdrdofdYe0GteDRg.jpg"
          price={168000}
        />
      </div>
    </>
  );
}

export default App;
