package livrosAPI.service;

import livrosAPI.dto.LivroDTO;
import livrosAPI.entity.Livro;
import livrosAPI.exception.IsbnDuplicadoException;
import livrosAPI.exception.LivroNaoEncontradoException;
import livrosAPI.repository.LivroRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LivroService {

    private final LivroRepository livroRepository;
    private final LogService logService;

    @Transactional(readOnly = true)
    public List<LivroDTO> listarTodos() {
        logService.info("Listando todos os livros");
        return livroRepository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public LivroDTO buscarPorId(Long id) {
        logService.info("Buscando livro por ID: " + id);
        Livro livro = livroRepository.findById(id)
                .orElseThrow(() -> new LivroNaoEncontradoException("Livro não encontrado com ID: " + id));
        return toDTO(livro);
    }

    @Transactional(readOnly = true)
    public List<LivroDTO> buscarPorGenero(String genero) {
        logService.info("Buscando livros por Genero: " + genero);
        return livroRepository.findByGeneroIgnoreCase(genero)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public LivroDTO salvar(LivroDTO dto) {
        logService.info("Salvando novo livro: " + dto.getTitulo());

        if (livroRepository.existsByIsbn(dto.getIsbn())) {
            throw new IsbnDuplicadoException("Já existe um livro cadastrado com o ISBN: " + dto.getIsbn());
        }

        Livro livro = toEntity(dto);
        Livro salvo = livroRepository.save(livro);
        logService.registrarAcao("CRIACAO", "Livro", salvo.getId());
        return toDTO(salvo);
    }

    @Transactional
    public LivroDTO atualizar(Long id, LivroDTO dto) {
        logService.info("Atualizando livro ID: " + id);

        Livro livro = livroRepository.findById(id)
                .orElseThrow(() -> new LivroNaoEncontradoException("Livro não encontrado com ID: " + id));

        livro.setTitulo(dto.getTitulo());
        livro.setAutor(dto.getAutor());
        livro.setIsbn(dto.getIsbn());
        livro.setDataPublicacao(dto.getDataPublicacao());
        livro.setGenero(dto.getGenero());
        livro.setNumeroPaginas(dto.getNumeroPaginas());
        livro.setStatus(dto.getStatus());
        livro.setInicioLeitura(dto.getInicioLeitura());
        livro.setNota(dto.getNota());
        livro.setComentario(dto.getComentario());

        Livro atualizado = livroRepository.save(livro);
        logService.registrarAcao("ATUALIZACAO", "Livro", atualizado.getId());
        return toDTO(atualizado);
    }

    @Transactional
    public void deletar(Long id) {
        logService.info("Deletando livro ID: " + id);

        if (!livroRepository.existsById(id)) {
            throw new LivroNaoEncontradoException("Livro não encontrado com ID: " + id);
        }

        livroRepository.deleteById(id);
        logService.registrarAcao("EXCLUSAO", "Livro", id);
    }

    // ---- Mappers ----

    public LivroDTO toDTO(Livro livro) {
        return LivroDTO.builder()
                .id(livro.getId())
                .titulo(livro.getTitulo())
                .autor(livro.getAutor())
                .isbn(livro.getIsbn())
                .dataPublicacao(livro.getDataPublicacao())
                .genero(livro.getGenero())
                .numeroPaginas(livro.getNumeroPaginas())
                .status(livro.getStatus())
                .inicioLeitura(livro.getInicioLeitura())
                .nota(livro.getNota())
                .comentario(livro.getComentario())
                .build();
    }

    public Livro toEntity(LivroDTO dto) {
        return Livro.builder()
                .titulo(dto.getTitulo())
                .autor(dto.getAutor())
                .isbn(dto.getIsbn())
                .dataPublicacao(dto.getDataPublicacao())
                .genero(dto.getGenero())
                .numeroPaginas(dto.getNumeroPaginas())
                .status(dto.getStatus())
                .inicioLeitura(dto.getInicioLeitura())
                .nota(dto.getNota())
                .comentario(dto.getComentario())
                .build();
    }
}