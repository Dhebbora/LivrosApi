package livrosAPI.facade;

import livrosAPI.dto.LivroDTO;
import livrosAPI.entity.Livro;
import livrosAPI.service.AutorService;
import livrosAPI.service.LivroService;
import livrosAPI.service.LogService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.stream.Collectors;


@Component
@RequiredArgsConstructor
public class LivroFacade {

    private final LivroService livroService;
    private final AutorService autorService;
    private final LogService logService;

    public List<LivroDTO> listarTodos() {
        logService.info("Facade -> listarTodos");
        return livroService.listarTodos();
    }

    public LivroDTO buscarPorId(Long id) {
        logService.info("Facade -> buscarPorId: " + id);
        return livroService.buscarPorId(id);
    }

    public List<LivroDTO> buscarPorGenero(String genero) {
        logService.info("Facade -> buscarPorGenero: " + genero);
        return livroService.buscarPorGenero(genero);
    }

    public LivroDTO salvar(LivroDTO dto) {
        logService.info("Facade -> salvar livro: " + dto.getTitulo());
        return livroService.salvar(dto);
    }

    public LivroDTO atualizar(Long id, LivroDTO dto) {
        logService.info("Facade -> atualizar livro ID: " + id);
        return livroService.atualizar(id, dto);
    }

    public void deletar(Long id) {
        logService.info("Facade -> deletar livro ID: " + id);
        livroService.deletar(id);
    }

    public List<LivroDTO> buscarLivrosPorAutor(String autor) {
        logService.info("Facade -> buscarLivrosPorAutor: " + autor);
        return autorService.buscarLivrosPorAutor(autor)
                .stream()
                .map(livroService::toDTO)
                .collect(Collectors.toList());
    }

    public long contarLivrosPorAutor(String autor) {
        logService.info("Facade -> contarLivrosPorAutor: " + autor);
        return autorService.contarLivrosPorAutor(autor);
    }
}