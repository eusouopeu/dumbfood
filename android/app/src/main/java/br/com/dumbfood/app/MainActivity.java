package br.com.dumbfood.app;

import android.content.Intent;
import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        // Precisa ser registrado antes do super.onCreate(): é ele quem monta o Bridge e
        // dispara a intent inicial (compartilhamento a frio) para os plugins já carregados.
        registerPlugin(ShareReceiverPlugin.class);
        registerPlugin(AtalhosPlugin.class);
        registerPlugin(CompartilharPlugin.class);
        registerPlugin(LugaresPlugin.class);
        super.onCreate(savedInstanceState);
        // Só na abertura de verdade: recriar a tela ou voltar pelos recentes repete o Intent antigo.
        boolean recente = (getIntent().getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0;
        if (savedInstanceState == null && !recente) registrarNoPombo(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        registrarNoPombo(intent);
    }

    /**
     * dumbfood://registrar (avisos da cozinha): desliga o alarme e segue para o Pombo. Passa por
     * aqui porque o Android 12+ não deixa um serviço ou receiver abrir tela a partir da notificação.
     */
    private void registrarNoPombo(Intent intent) {
        if (intent == null || intent.getData() == null || !"registrar".equals(intent.getData().getHost())) return;
        if (Lugares.prefs(this).getBoolean("alarmeTocando", false)) stopService(new Intent(this, AlarmeService.class));
        AtalhosPlugin.irAoPombo(this);
    }
}
