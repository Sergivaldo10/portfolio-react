function Projetos() {

  const projetos = [
    {
      nome: "Portfólio HTML",
      descricao: "Meu primeiro site com HTML, CSS e JS"
    },
    {
      nome: "Projeto React",
      descricao: "Versão do portfólio usando React"
    }
  ];

  return (
    <section>
      <h2>Meus Projetos</h2>

      {projetos.map((p, index) => (
        <div key={index}>
          <h3>{p.nome}</h3>
          <p>{p.descricao}</p>
        </div>
      ))}

    </section>
  );
}

export default Projetos;