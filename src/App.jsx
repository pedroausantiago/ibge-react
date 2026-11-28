import { useState, useEffect } from 'react';
import styles from './App.module.css';

function App() {
    const [estados, setEstados] = useState([]);
    const [estadoSelecionado, setEstadoSelecionado] = useState('');
    const [cidades, setCidades] = useState([]);

    useEffect(() => {
        fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados')
            .then(response => response.json())
            .then(data => setEstados(data))
            .catch(error => console.error('Erro ao buscar estados:', error));
    }, []);

    useEffect(() => {
        if (estadoSelecionado) {
            fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${estadoSelecionado}/municipios`)
                .then(response => response.json())
                .then(data => setCidades(data))
                .catch(error => console.error('Erro ao buscar cidades:', error));
        } else {
            setCidades([]);
        }
    }, [estadoSelecionado]);

    return (
        <main className={styles.container}>
            <h1>Estados e Cidades</h1>

            <p className={styles.subtitulo}>
                Consulta à API de Localidades do IBGE
            </p>

            <form className={styles.formulario}>
                <label htmlFor="estado">Estado:</label>

                <select
                    id="estado"
                    value={estadoSelecionado}
                    onChange={e => {
                        setCidades([]);
                        setEstadoSelecionado(e.target.value);
                    }}
                >
                    <option value="">Selecione um estado</option>

                    {estados.map(estado => (
                        <option key={estado.id} value={estado.id}>
                            {estado.nome}
                        </option>
                    ))}
                </select>

                {estadoSelecionado && cidades.length > 0 && (
                    <>
                        <label htmlFor="cidade">Cidade:</label>

                        <select id="cidade" key={estadoSelecionado}>
                            <option value="">Selecione uma cidade</option>

                            {cidades.map(cidade => (
                                <option key={cidade.id} value={cidade.id}>
                                    {cidade.nome}
                                </option>
                            ))}
                        </select>
                    </>
                )}
            </form>
        </main>
    );
}

export default App;