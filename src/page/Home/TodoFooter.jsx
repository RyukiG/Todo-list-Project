import { Link } from 'react-router-dom';
import Contato from '../../../public/Contato.png';
import Email from '../../../public/Email.png';
import Contato_Celular from '../../../public/Contato Celular.png';
import Cpnj from '../../../public/Cpnj.png';

export function TodoFooter() {
  return (
    <>
      <div>
        <div className="mt-10 w-full bg-gray-700">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4 py-3 text-center md:flex-row md:justify-around md:text-left">
            <p className="font-semibold text-white">
              Se conecte com as nossas redes sociais!
            </p>

            <div className="flex gap-3">
              <a
                className="hover:text-blue-400"
                href="https://facebook.com"
                target="_blank"
              >
                Facebook
              </a>

              <a
                className="hover:text-blue-400"
                href="https://instagram.com"
                target="_blank"
              >
                Instagram
              </a>

              <a
                className="hover:text-blue-400"
                href="https://telegram.com"
                target="_blank"
              >
                Telegram
              </a>
            </div>
          </div>
        </div>

        <div className="w-full bg-gray-600">
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-10 md:px-8 lg:px-7">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col rounded-xl border-2 border-transparent p-2 transition duration-300 hover:border-white/20">
                <h2 className="mb-5 text-xl text-white">Compania</h2>
                <p>
                  TodoList é um aplicativo e software de gerenciamento de
                  tarefas e produtividade, criado com o objetivo de ajudar
                  pessoas a organizarem suas vidas pessoais e profissionais.
                </p>
              </div>

              <div className="flex flex-col rounded-xl border-2 border-transparent p-2 transition duration-300 hover:border-white/20">
                <h2 className="mb-5 text-xl text-white">Produtos</h2>

                <div className="flex flex-col gap-2">
                  <a href="/" className="hover:text-blue-400">
                    Criação de Listas
                  </a>
                  <a href="/" className="hover:text-blue-400">
                    Edição de Listas
                  </a>
                  <a href="/" className="hover:text-blue-400">
                    UI e UX Moderno
                  </a>
                  <a href="/" className="hover:text-blue-400">
                    Responsividade Automática
                  </a>
                </div>
              </div>

              <div className="flex flex-col rounded-xl border-2 border-transparent p-2 transition duration-300 hover:border-white/20">
                <h2 className="mb-5 text-xl text-white">Links Uteis</h2>

                <div className="flex flex-col gap-2">
                  <Link to="/" className="hover:text-blue-400">
                    Sua Aconta
                  </Link>
                  <Link to="/" className="hover:text-blue-400">
                    Cadastar
                  </Link>
                  <Link to="/" className="hover:text-blue-400">
                    Configurações
                  </Link>
                  <Link to="/" className="hover:text-blue-400">
                    Ajuda
                  </Link>
                </div>
              </div>

              <div className="flex flex-col rounded-xl border-2 border-transparent p-2 transition duration-300 hover:border-white/20">
                <h2 className="mb-5 text-xl text-white">Contato</h2>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1">
                    <img src={Contato} alt="Contato" width="20" height="20" />
                    <p>Curitibanos, CN 32052, BR</p>
                  </div>

                  <div className="flex items-center gap-1">
                    <img src={Email} alt="Email" width="20" height="20" />
                    <p>TodoListContato@gmail.com</p>
                  </div>

                  <div className="flex items-center gap-1">
                    <img
                      src={Contato_Celular}
                      alt="Contact Phone"
                      width="20"
                      height="20"
                    />
                    <p>+ 49 234 567 78</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <img src={Cpnj} alt="CPNJ" width="20" height="20" />
                    <p>CPNJ 12.324.854.238 32</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
