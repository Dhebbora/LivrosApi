package livrosAPI.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "livros")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Livro {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String titulo;

    @Column(nullable = false)
    private String autor;

    @Column(unique = true, nullable = false)
    private String isbn;

    private LocalDate dataPublicacao;

    private String genero;

    private Integer numeroPaginas;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StatusLeitura status;

    private LocalDate inicioLeitura;

    @Column(columnDefinition = "INT DEFAULT 0")
    private Integer nota;

    @Column(columnDefinition = "TEXT")
    private String comentario;
}