package livrosAPI.entity;


public enum StatusLeitura {
    NAO_LIDO("Falta ler"),
    LENDO("Lendo"),
    LIDO("Lido");

    private final String descricao;

    StatusLeitura(String descricao) {
        this.descricao = descricao;
    }

    public String getDescricao() {
        return descricao;
    }
}
