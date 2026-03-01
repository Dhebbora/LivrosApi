package livrosAPI.repository;

import livrosAPI.entity.Livro;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LivroRepository extends JpaRepository<Livro, Long> {

    Optional<Livro> findByGenero(String genero);

    List<Livro> findByAutorIgnoreCase(String autor);

    List<Livro> findByGeneroIgnoreCase(String genero);

    boolean existsByIsbn(String isbn);
}