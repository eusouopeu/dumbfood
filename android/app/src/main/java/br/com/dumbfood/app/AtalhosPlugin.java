package br.com.dumbfood.app;

import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Ponte dos atalhos do ícone (res/xml/shortcuts.xml) e dos avisos por lugar, e a passagem ao
 * Pombo, onde fica o diário.
 *
 * Atalhos e avisos abrem a MainActivity com uma URI "dumbfood://<destino>"; aqui ela vira o
 * evento "abrir" para o JS navegar. Cobre abertura a frio e app já aberto, como o
 * ShareReceiverPlugin.
 */
@CapacitorPlugin(name = "Atalhos")
public class AtalhosPlugin extends Plugin {

    private static final String POMBO = "com.eusouopeu.elo";

    @Override
    protected void handleOnNewIntent(Intent intent) {
        super.handleOnNewIntent(intent);
        if (intent == null || !Intent.ACTION_VIEW.equals(intent.getAction())) return;
        Uri uri = intent.getData();
        if (uri == null || !"dumbfood".equals(uri.getScheme())) return;
        JSObject data = new JSObject();
        data.put("destino", uri.getHost());
        notifyListeners("abrir", data, true);
    }

    /** Abre o Pombo na folha de registrar refeição (extra "acao" do AtalhoPlugin dele). */
    static boolean irAoPombo(Context ctx) {
        Intent i = new Intent(Intent.ACTION_VIEW)
            .setClassName(POMBO, POMBO + ".MainActivity")
            .putExtra("acao", "refeicao")
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try {
            ctx.startActivity(i);
            return true;
        } catch (ActivityNotFoundException | SecurityException e) {
            return false;
        }
    }

    @PluginMethod
    public void abrirPombo(PluginCall call) {
        if (irAoPombo(getActivity())) call.resolve();
        else call.reject("nao-instalado");
    }
}
