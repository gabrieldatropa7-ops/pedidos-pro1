export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 pb-24">

      {/* Header */}
      <header className="bg-red-600 text-white rounded-b-[35px] shadow-lg p-6">

        <h1 className="text-3xl font-extrabold">
          🍔 Pedidos Pro
        </h1>

        <p className="mt-1 text-red-100">
          Venda mais. Gerencie melhor.
        </p>

        <div className="mt-5">
          <input
            type="text"
            placeholder="Pesquisar produtos..."
            className="w-full p-4 rounded-2xl text-gray-700 outline-none"
          />
        </div>

      </header>

      {/* Banner */}

      <section className="p-5">

        <div className="rounded-3xl bg-gradient-to-r from-red-600 to-orange-500 text-white p-6 shadow-lg">

          <p className="font-bold">
            🔥 Promoção da Semana
          </p>

          <h2 className="text-3xl font-black mt-2">
            Play Burguer
          </h2>

          <p className="mt-2">
            Carne tripla • Bacon • Cheddar
          </p>

          <div className="mt-5 text-4xl font-black">
            R$ 33,00
          </div>

        </div>

      </section>

      {/* Categorias */}

      <section className="px-5">

        <h2 className="font-bold text-xl mb-4">
          Categorias
        </h2>

        <div className="grid grid-cols-4 gap-3">

          <Categoria emoji="🍔" nome="Burger" />

          <Categoria emoji="🍟" nome="Porções" />

          <Categoria emoji="🥤" nome="Bebidas" />

          <Categoria emoji="🍕" nome="Pizza" />

        </div>

      </section>

      {/* Produtos */}

      <section className="p-5">

        <h2 className="font-bold text-xl mb-4">
          Mais Vendidos
        </h2>

        <Produto
          nome="Play Burguer"
          descricao="Pão brioche • Carne tripla • Bacon"
          preco="33,00"
        />

        <Produto
          nome="Play Bacon"
          descricao="Duas carnes • Muito bacon"
          preco="39,90"
        />

      </section>

    </main>
  );
}

function Categoria({
  emoji,
  nome,
}: {
  emoji: string;
  nome: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-4 text-center shadow">

      <div className="text-4xl">
        {emoji}
      </div>

      <p className="mt-2 font-semibold text-sm">
        {nome}
      </p>

    </div>
  );
}

function Produto({
  nome,
  descricao,
  preco,
}: {
  nome: string;
  descricao: string;
  preco: string;
}) {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-4 mb-4">

      <div className="flex gap-4">

        <div className="w-24 h-24 rounded-2xl bg-gray-300 flex items-center justify-center text-5xl">
          🍔
        </div>

        <div className="flex-1">

          <h3 className="font-bold text-lg">
            {nome}
          </h3>

          <p className="text-gray-500 text-sm mt-2">
            {descricao}
          </p>

          <div className="flex justify-between items-center mt-4">

            <span className="text-red-600 font-black text-2xl">
              R$ {preco}
            </span>

            <button className="bg-red-600 text-white px-5 py-2 rounded-xl font-bold hover:bg-red-700">
              Adicionar
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}