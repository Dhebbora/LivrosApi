package livrosAPI.service;

import livrosAPI.entity.Livro;
import livrosAPI.repository.LivroRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AutorService {

    private final LivroRepository livroRepository;
    private final LogService logService;

    public List<Livro> buscarLivrosPorAutor(String autor) {
        logService.info("Buscando livros do autor: " + autor);
        List<Livro> livros = livroRepository.findByAutorIgnoreCase(autor);
        logService.info("Encontrados " + livros.size() + " livro(s) para o autor: " + autor);
        return livros;
    }

    public boolean autorPossuiLivrosCadastrados(String autor) {
        logService.info("Verificando se autor possui livros cadastrados: " + autor);
        boolean possuiLivros = !livroRepository.findByAutorIgnoreCase(autor).isEmpty();
        logService.info("Autor possui livros: " + possuiLivros);
        return possuiLivros;
    }

    public long contarLivrosPorAutor(String autor) {
        logService.info("Contando livros do autor: " + autor);
        long total = livroRepository.findByAutorIgnoreCase(autor).size();
        logService.info("Total de livros encontrados: " + total);
        return total;
    }
}