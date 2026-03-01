package livrosAPI.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import livrosAPI.entity.StatusLeitura;
import lombok.*;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LivroDTO {

    private Long id;

    @NotBlank(message = "Título é obrigatório")
    private String titulo;

    @NotBlank(message = "Autor é obrigatório")
    private String autor;

    @NotBlank(message = "ISBN é obrigatório")
    private String isbn;

    private LocalDate dataPublicacao;

    private String genero;

    @NotNull(message = "Número de páginas é obrigatório")
    private Integer numeroPaginas;

    @NotNull(message = "Status de leitura é obrigatório")
    private StatusLeitura status;

    private LocalDate inicioLeitura;

    private Integer nota;

    private String comentario;
}