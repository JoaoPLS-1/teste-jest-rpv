import { render, screen } from "@testing-library/react"
import { NovaTarefa } from "./NovaTarefa"
import "@testing-library/jest-dom"
import userEvent from "@testing-library/user-event"
import { experimental_taintObjectReference } from "react"

describe('Componente de NOva Tarefa', () => {
    it('Deve renderizar o input e o botão corretamente na tela', () => {
        render(<NovaTarefa onAdicionar={() => {}} />);

        const input = screen.getByPlaceholderText('Digite a nova tarefa')
        const button = screen.getByRole('button', { name: 'Adicionar' })

        expect(input).toBeInTheDocument()
        expect(button).toBeInTheDocument()


    })

    it('Deve chamar a função onAdicionar enviando o texto digitado', async () => {
        const funcaoEspia = jest.fn()

        render(<NovaTarefa onAdicionar={funcaoEspia} />);
        const input = screen.getByPlaceholderText('Digite a nova tarefa')
        const button = screen.getByRole('button', { name: 'Adicionar' })

        await userEvent.type(input, 'Estudar')
        await userEvent.click(button)

        expect(funcaoEspia).toHaveBeenCalledTimes(1)
        expect(funcaoEspia).toHaveBeenCalledWith('Estudar')
        expect(input).toHaveValue('')

    })
})