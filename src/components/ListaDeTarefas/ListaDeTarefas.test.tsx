// Faremos aqui nossos testes.

import { getByText, render, screen } from "@testing-library/react"
import { ListaDeTarefas } from "./ListaDeTarefas"
import "@testing-library/jest-dom"
import userEvent from "@testing-library/user-event"

// 1. Ação -> Renderize o component passando um array [] na prop tarefas
// 1.1 Validação -> Verifique se o texto "Nenhuma tarefa pendente!" está no documento
// 1.2 Validação -> Garantir que o número 0 não está sendo renderizado em tela

// 2. Ação -> Renderize o componente passando um array com pelo menos 2 tarefas mockadas (ex: id 1 e id 2) e crie um mock para a prop onExcluir (jest.fn()). Não simule nenhum clique ainda.

// 2.1 Validação: Verifique se a função mockada onExcluir NÃO foi chamada nenhuma vez (not.toHaveBeenCalled()).


// 3. Ação ->  Após corrigir o bug do botão no arquivo ListaDeTarefas.jsx (transformando em uma arrow function), faça o teste renderizar a lista com 2 tarefas.
// 3.1 Ação do Usuário -> Use o userEvent.click para clicar no botão "Excluir" da primeira tarefa.
// 3.2 Validação -> Verifique se a função mockada onExcluir foi chamada exatamente 1 vez, e se ela recebeu como argumento o id correto da tarefa que você clicou (toHaveBeenCalledWith(idDaTarefa)).

describe('Componente de Lista de Tarefas', () => {
    it('Deve rendetizar a tarefa validando se está vazia', () => {
        render(<ListaDeTarefas tarefas={() => []} onExcluir={jest.fn()} />)
        expect(screen.getByText('Nenhuma tarefa pendente!')).toBeInTheDocument()
        expect(screen.queryByText(0)).toBeInTheDocument
    })

    it('deve renderizar o componente com duas tarefas', () => {
        const tarefasMockdas = [
            { id: 1, titulo: 'Tarefa 1' },
            { id: 2, titulo: 'Tarefa 2' },
        ]
        const FuncaoEspia = jest.fn()
        render(<ListaDeTarefas tarefas={tarefasMockdas} onExcluir={FuncaoEspia} />)
        expect(FuncaoEspia).not.toHaveBeenCalled()
    })

    it('deve excluir a tarefa correta ao clicar no botão "Excluir"', async () => {
        const tarefasMockdas = [
            { id: 1, titulo: 'Tarefa 1' },
            { id: 2, titulo: 'Tarefa 2' },
        ]
        const FuncaoEspia = jest.fn()
        render(<ListaDeTarefas tarefas={tarefasMockdas} onExcluir={FuncaoEspia} />)
        const buttonExcluir = screen.getAllByRole('button', {name: 'Excluir'}) //Nao sabia da implementação do getAllByRole
        await userEvent.click(buttonExcluir[0]) // Não sabia que era assim que consultava a primeira tarefa
        expect(FuncaoEspia).toHaveBeenCalledWith(1)
        expect(FuncaoEspia).toHaveBeenCalledTimes(1)
    })

})