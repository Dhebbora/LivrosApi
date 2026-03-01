package livrosAPI.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Slf4j
@Service
public class LogService {

    public void info(String mensagem) {
        log.info("[INFO] {}", mensagem);
    }

    public void warn(String mensagem) {
        log.warn("[WARN] {}", mensagem);
    }

    public void error(String mensagem, Throwable ex) {
        log.error("[ERROR] {} - Causa: {}", mensagem, ex.getMessage(), ex);
    }

    public void registrarAcao(String acao, String entidade, Object id) {
        log.info("[AUDITORIA] Ação: {} | Entidade: {} | ID: {}", acao, entidade, id);
    }
}