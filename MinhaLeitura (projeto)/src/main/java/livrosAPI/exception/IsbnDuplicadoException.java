package livrosAPI.exception;

public class IsbnDuplicadoException extends RuntimeException {
    
    public IsbnDuplicadoException(String mensagem) {
        super(mensagem);
    }

    public IsbnDuplicadoException(String mensagem, Throwable causa) {
        super(mensagem, causa);
    }
}
