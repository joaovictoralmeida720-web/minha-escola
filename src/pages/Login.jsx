import { supabase } from '../supabase'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Login.css'

const [alunos, setAlunos] = useState([])    
const [carregando, setCarregando] = useState(true)    

useEffect(() => {        async function buscarAlunos() {
    const { data, error } = await supabase                
    .from('alunos')                
    .select('*')                
    .order('nome')            
    if (error) {                
        alert('Erro ao consultar alunos: ' + error.message)            
    } else {                
        setAlunos(data)           
     }        
    }            
    setCarregando(false)        
    buscarAlunos()    
}, [])

    return (
    <div className="pagina-login">  
        <form className="formulario-login" onSubmit={entrar}>
        <h1>Sistema de Qualidade do Ensino</h1>
        <h2>Entrar no sistema</h2>

        <CampoTexto
        label="E-mail"
        tipo="text"
        value={email}
        onChange={(evento) => setEmail(evento.target.value)}
    />

        <CampoTexto
        label="Senha"
        tipo="password"
        value={senha}
        onChange={(evento) => setSenha(evento.target.value)}
    />

       <Botao type="submit">Entrar</Botao>
     </form>
    </div>
   )

export default Login