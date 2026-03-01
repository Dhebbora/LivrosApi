package livrosAPI.controller;

import livrosAPI.dto.LivroDTO;
import livrosAPI.facade.LivroFacade;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/livros")
@RequiredArgsConstructor
public class LivroController {

    private final LivroFacade livroFacade;

    @GetMapping
    public ResponseEntity<List<LivroDTO>> listarTodos() {
        return ResponseEntity.ok(livroFacade.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<LivroDTO> buscarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(livroFacade.buscarPorId(id));
    }

    @GetMapping("/genero/{genero}")
    public ResponseEntity<List<LivroDTO>> buscarPorGenero(@PathVariable String genero) {
        return ResponseEntity.ok(livroFacade.buscarPorGenero(genero));
    }

    @GetMapping("/autor/{autor}")
    public ResponseEntity<List<LivroDTO>> buscarPorAutor(@PathVariable String autor) {
        return ResponseEntity.ok(livroFacade.buscarLivrosPorAutor(autor));
    }

    @GetMapping("/autor/{autor}/total")
    public ResponseEntity<Long> contarPorAutor(@PathVariable String autor) {
        return ResponseEntity.ok(livroFacade.contarLivrosPorAutor(autor));
    }

    @PostMapping
    public ResponseEntity<LivroDTO> salvar(@RequestBody @Valid LivroDTO dto) {
        LivroDTO salvo = livroFacade.salvar(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(salvo);
    }

    @PutMapping("/{id}")
    public ResponseEntity<LivroDTO> atualizar(
            @PathVariable Long id,
            @RequestBody @Valid LivroDTO dto) {
        return ResponseEntity.ok(livroFacade.atualizar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        livroFacade.deletar(id);
        return ResponseEntity.noContent().build();
    }
}
