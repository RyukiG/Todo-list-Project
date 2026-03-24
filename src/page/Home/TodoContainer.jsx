import TodoListLogo from "../../../public/TodoList Logo.png"

export function TodoContainer() {
  return (
    <>
      <main className="w-full flex-1 px-3 py-3">
        <div className="mx-auto flex h-full w-full max-w-7xl justify-center px-3 py-3">
          <div className="inline-flex flex-col items-center gap-10 px-3 py-4 font-['Montserrat']">
            <p className="text-5xl">✨ Organize sua rotina com clareza</p>
            <p className="text-lg text-gray-600">
              Planeje seu dia, acompanhe cada etapa e transforme metas soltas em
              tarefas concluidas com mais foco e consistencia.
            </p>
          </div>
        </div>

        <div className="mx-auto mb-12 grid max-w-7xl grid-cols-1 justify-items-center gap-4 px-3 py-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="flex min-h-40 w-full max-w-md items-center justify-center rounded-lg bg-blue-500/15 px-4 text-xl">
            📝 Crie listas inteligentes para separar estudos, trabalho e vida
            pessoal em um so lugar.
          </div>
          <div className="flex min-h-40 w-full max-w-md items-center justify-center rounded-lg bg-blue-500/15 px-4 text-xl">
            📊 Acompanhe seu progresso em tempo real e visualize o que ja foi
            feito e o que ainda precisa de atencao.
          </div>
          <div className="flex min-h-40 w-full max-w-md items-center justify-center rounded-lg bg-blue-500/15 px-4 text-xl">
            🚀 Mantenha sua produtividade em alta com uma interface simples,
            moderna e pronta para o seu dia a dia.
          </div>
        </div>

        <div className="mx-auto mb-20 flex max-w-7xl flex-col items-center gap-6 md:flex-row md:items-center md:justify-evenly">
          <div className="flex max-w-[600px] flex-col items-center justify-around gap-4 text-center md:text-left">
            <div className="text-4xl font-['Montserrat']">
              Porque TodoList é tão ótimo?
            </div>
            <div className="flex max-w-md text-xl">
              Você consegue se organizar ao longo do dia com as anotações que
              você faz com o TodoList!
            </div>
          </div>

          <div>
            <img
              className="w-full max-w-[500px] rounded-xl"
              src={TodoListLogo}
              alt="Logo"
            />
          </div>
        </div>

        <div className="flex justify-center">
          <div className="flex flex-col justify-center gap-4 text-center">
            <div>
              <button className="rounded-xl bg-green-400/25 px-5 py-5 text-lg text-green-600 transition-all duration-75 hover:px-14">
                Começar AGORA
              </button>
            </div>
            <p className="bg-gradient-to-r from-green-200 to-green-600 bg-clip-text text-4xl font-semibold text-transparent">
              Junte-se a nossa plataforma!
            </p>
            <p className="text-xl text-green-600">PLANO GRATUITO VITALÍCIO</p>
          </div>
        </div>
      </main>
    </>
  );
}
