 import React, {
  useState,
  useEffect
} from "react"
import {

  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer

} from "recharts"

import "./App.css"

function App() {

  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [mensagem, setMensagem] = useState("")
  const [modoCadastro, setModoCadastro] = useState(false)
  const [logado, setLogado] = useState(false)
  const [analise, setAnalise] = useState(null)
  const [salario, setSalario] = useState("")
  const [gastos, setGastos] = useState("")
  const [poupanca, setPoupanca] = useState("")
  const [onboarding, setOnboarding] = useState(true)
  const [nome, setNome] = useState("")
  const [objetivo, setObjetivo] = useState("")
  const [historico, setHistorico] = useState([]) 
  const [usuario, setUsuario] = useState("")

useEffect(() => {

  const usuarioLogado =
    localStorage.getItem(
      "genesis_logado"
    )

  if (usuarioLogado === "true") {

    setLogado(true)

    carregarAnalise()

  }

}, [])

  async function login() {

    try {

      const resposta = await fetch(
        "https://genesis-backend-8f12.onrender.com",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            email,
            senha
          })
        }
      )

      const dados = await resposta.json()

      if (dados.status === "erro") {

        setMensagem("Email ou senha inválidos")

        return
      }

      setMensagem("Login realizado com sucesso")

      setLogado(true)
      setUsuario(email)
      localStorage.setItem(
        "genesis_logado",
        "true"
      )
      carregarAnalise()

    } catch (erro) {

      setMensagem("Erro ao conectar ao servidor")

    }

  }


  async function cadastrar() {

    try {

      const resposta = await fetch(
        "https://genesis-backend-8f12.onrender.com",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            email,
            senha
          })
        }
      )

      const dados = await resposta.json()

      if (dados.error) {

        setMensagem("Erro ao criar conta")

        return
      }

      setMensagem("Conta criada com sucesso")

      setModoCadastro(false)

    } catch (erro) {

      setMensagem("Erro ao conectar ao servidor")

    }

  }

  async function carregarAnalise() {

  try {

    const resposta = await fetch(
      "https://genesis-backend-8f12.onrender.com"
    )

    const dados = await resposta.json()

    setAnalise(dados)

  } catch {

    console.log(
      "Erro ao carregar análise"
    )

  }

}

 async function carregarHistorico() {

  try {

    const resposta = await fetch(
     " https://genesis-backend-8f12.onrender.com"
    )

    const dados = await resposta.json()

    setHistorico(dados)

  } catch {

    console.log(
      "Erro histórico"
    )

  }

}

  async function enviarDados() {

  try {

    const resposta = await fetch(
      "https://genesis-backend-8f12.onrender.com",
      {
        method:"POST",

        headers:{
          "Content-Type":"application/json"
        },

        body:JSON.stringify({

        email:usuario,

        salario:Number(salario),

        gastos:Number(gastos),

        poupanca:Number(poupanca)


        })

      }
    )

    const dados = await resposta.json()

    setAnalise(dados)
    carregarHistorico()
  } catch {

    console.log(
      "Erro ao enviar dados"
    )

  }

}
  if (logado) {

    return (

      <div className="dashboard">

        <aside className="sidebar">

          <h1>GENESIS</h1>

          <ul>

            <li>Dashboard</li>

            <li>Análises</li>

            <li>Alertas</li>

            <li>IA Insights</li>

            <li>Configurações</li>
            <li
               onClick={() => {

                localStorage.removeItem(
                 "genesis_logado"
                )

               setLogado(false)

            }}
           >Logout

           </li>

          </ul>

        </aside>

        <main className="main-content">

          <header className="topbar">

            <h2>
              Painel Inteligente
            </h2>

          </header>

          <section className="hero-card">

            <p className="small-text">
              SCORE FINANCEIRO
            </p>

            <h1 className="score">
              {
                analise
                 ? analise.score.score
                 : "..."
              }
            </h1>

            <p className="status positivo">
              {
                analise
                 ? analise.risco.risco
                 : "..."
              }
            </p>
            {
              analise &&
              analise.alertas.length > 0 && (

            <section className="alerta-box">

               <h2>
                 Alertas Inteligentes
               </h2>

            {

              analise.alertas.map(
                (alerta, index) => (

              <div
                key={index}

                className="alerta-item"
              >

                {alerta}

              </div>

            )
          )

        }

       </section>

      )
    }

          </section>

          <section className="cards">

            <div className="info-card">

              <h3>Perfil</h3>

              <p>{
                   analise
                    ? analise.habitos.perfil
                    : "..."
                 }</p>

            </div>

            <div className="info-card">

              <h3>Reserva</h3>

              <p>5.4 meses</p>

            </div>

            <div className="info-card">

              <h3>Gastos</h3>

              <p>Controlados</p>

            </div>

          </section>

          <section className="finance-form">

               <h2>
                 Atualizar Dados Financeiros
               </h2>

               <input
                 type="number"
                 placeholder="Salário mensal"

                 value={salario}

                 onChange={(e)=>
                 setSalario(e.target.value)
                 }
                />

               <input
                 type="number"
                 placeholder="Gastos mensais"

                 value={gastos}

                 onChange={(e)=>
                 setGastos(e.target.value)
                 }
                />

               <input
                 type="number"
                 placeholder="Valor poupado"

                 value={poupanca}

                 onChange={(e)=>
                 setPoupanca(e.target.value)
                 }
                />

               <button
                 onClick={enviarDados}
                 >
                  Analisar
               </button>

          </section>

          <section className="ia-box">

            <h2>IA Insights</h2>

            <ul>
             {
               analise &&
               analise.insights.map(
               (item, index) => (

               <li key={index}>
                  {item}
               </li>

             )
           )
         }
            </ul>

          </section>
          <section className="historico-box">

           <h2>
              Histórico Financeiro
           </h2>

           {

              historico.map(
                (item, index) => (

              <div
                key={index}

                className="historico-item"
              >

              <p>
                 Score:
                  {item.score}
              </p>

              <p>
                 Risco:
                  {item.risco}
              </p>

              <p>
                 Perfil:
                  {item.perfil}
              </p>

                </div>

               )
             )

           }

         </section>
         <section className="grafico-box">

            <h2>
             Evolução Financeira
            </h2>

            <ResponsiveContainer
              width="100%"
              height={300}
            >

            <LineChart data={historico}>

            <XAxis dataKey="perfil" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"

              dataKey="score"

              stroke="#00FFB2"

              strokeWidth={3}
            />

             </LineChart>

           </ResponsiveContainer>

         </section>

        </main>

      </div>

    )

  }

 if (onboarding) {

  return (

    <div className="onboarding">

      <div className="onboarding-card">

        <h1>
          Bem-vindo ao Genesis IA
        </h1>

        <p>
          Sua inteligência financeira pessoal.
        </p>

        <input
          type="text"
          placeholder="Seu nome"

          value={nome}

          onChange={(e)=>
            setNome(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Seu salário"

          value={salario}

          onChange={(e)=>
            setSalario(e.target.value)
          }
        />

        <select

          value={objetivo}

          onChange={(e)=>
            setObjetivo(e.target.value)
          }
        >

          <option value="">
            Escolha seu objetivo
          </option>

          <option value="economizar">
            Economizar
          </option>

          <option value="investir">
            Investir
          </option>

          <option value="dividas">
            Sair das dívidas
          </option>

          <option value="controle">
            Controlar gastos
          </option>

        </select>

        <button

          onClick={() =>
            setOnboarding(false)
          }

        >

          Continuar

        </button>

      </div>

    </div>

  )

}
  return (

    <div className="app">

      <div className="overlay">

        <div className="login-card">

          <h1 className="logo">
            GENESIS IA
          </h1>

          <p className="subtitle">
            Inteligência financeira preditiva
          </p>

          <input
            type="email"
            placeholder="Seu email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Sua senha"
            value={senha}
            onChange={(e) =>
              setSenha(e.target.value)
            }
          />

          <button
            onClick={
              modoCadastro
              ? cadastrar
              : login
            }
          >

            {
              modoCadastro
              ? "Criar Conta"
              : "Entrar"
            }

          </button>

          <p className="mensagem">
            {mensagem}
          </p>

          <p
            className="toggle-mode"

            onClick={() =>
              setModoCadastro(
                !modoCadastro
              )
            }
          >

            {
              modoCadastro
              ? "Já possui conta? Entrar"
              : "Criar nova conta"
            }

          </p>

        </div>

      </div>

    </div>

  )

}

export default App
