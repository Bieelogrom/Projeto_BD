import { useEffect, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, Text, View } from 'react-native';

import { Botao } from '@/components/Botao';
import { Campo } from '@/components/Campo';
import { CartaoItem } from '@/components/CartaoItem';
import { EscolhaAdicao } from '@/components/EscolhaAdicao';
import { estilos } from '@/estilos';
import * as notaService from '@/services/notaFiscalService';
import type { NotaFiscal } from '@/types';
import * as alertas from '@/utils/alertas';
import { brParaIso, formatarValor, isoParaBr, mascararData } from '@/utils/formatacao';

export default function NotasFiscaisScreen() {
  const [numero, setNumero] = useState('');
  const [dataEmissao, setDataEmissao] = useState('');
  const [fornecedor, setFornecedor] = useState('');
  const [valorTotal, setValorTotal] = useState('');
  const [dataVencimento, setDataVencimento] = useState('');
  const [observacao, setObservacao] = useState('');
  const [pesquisa, setPesquisa] = useState('');
  const [notas, setNotas] = useState<NotaFiscal[]>([]);
  const [selecionada, setSelecionada] = useState<NotaFiscal | null>(null);
  const [escolhendo, setEscolhendo] = useState(false);
  const [pendente, setPendente] = useState<NotaFiscal | null>(null);

  useEffect(() => {
    recarregar();
  }, []);

  async function recarregar() {
    try {
      setNotas(await notaService.listarTodas());
    } catch (e) {
      alertas.erro(e instanceof Error ? e.message : 'Erro inesperado.');
    }
  }

  function limparCampos() {
    setSelecionada(null);
    setNumero('');
    setDataEmissao('');
    setFornecedor('');
    setValorTotal('');
    setDataVencimento('');
    setObservacao('');
  }

  function selecionar(nota: NotaFiscal) {
    setSelecionada(nota);
    setNumero(String(nota.numero));
    setDataEmissao(isoParaBr(nota.dataEmissao));
    setFornecedor(nota.fornecedor);
    setValorTotal(formatarValor(nota.valorTotal));
    setDataVencimento(isoParaBr(nota.dataVencimento));
    setObservacao(nota.observacao ?? '');
  }

  function montarNota(): NotaFiscal | null {
    const emissao = brParaIso(dataEmissao);
    const vencimento = brParaIso(dataVencimento);
    if (!numero.trim() || !fornecedor.trim() || !valorTotal.trim() || !emissao || !vencimento) {
      alertas.erro('- Todos os campos devem ser preenchidos corretamente\n');
      return null;
    }
    const erros: string[] = [];
    if (!/^\d+$/.test(numero.trim())) {
      erros.push("- Campo 'Número da NF' deve ser numérico e do tipo inteiro");
    }
    if (!/^\d+([.,]\d+)?$/.test(valorTotal.trim())) {
      erros.push("- Campo 'Valor Total' deve ser numérico");
    }
    if (erros.length > 0) {
      alertas.erro(erros.join('\n') + '\n');
      return null;
    }
    const nota: NotaFiscal = {
      numero: Number(numero.trim()),
      dataEmissao: emissao,
      fornecedor: fornecedor.trim(),
      valorTotal: Number(valorTotal.trim().replace(',', '.')),
      dataVencimento: vencimento,
      observacao: observacao,
    };
    const aviso = notaService.validarCampos(nota);
    if (aviso.trim()) {
      alertas.erro(aviso);
      return null;
    }
    return nota;
  }

  function adicionar() {
    const nota = montarNota();
    if (!nota) {
      return;
    }
    setPendente(nota);
    setEscolhendo(true);
  }

  async function adicionarPadrao() {
    const nota = pendente;
    setEscolhendo(false);
    if (!nota) {
      return;
    }
    try {
      if (await notaService.notaExiste(nota)) {
        alertas.erro("Já existe uma nota com esse número e fornecedor.\nSelecione-a na tabela e use 'Atualizar'.");
        return;
      }
      await notaService.adicionar(nota);
      concluirAdicao();
    } catch (e) {
      alertas.erro(e instanceof Error ? e.message : 'Erro inesperado.');
    }
  }

  async function adicionarViaProcedure() {
    const nota = pendente;
    setEscolhendo(false);
    if (!nota) {
      return;
    }
    try {
      const erro = await notaService.adicionarViaProcedure(nota);
      if (erro.trim()) {
        alertas.erro(erro);
        return;
      }
      concluirAdicao();
    } catch (e) {
      alertas.erro(e instanceof Error ? e.message : 'Erro inesperado.');
    }
  }

  function concluirAdicao() {
    alertas.sucesso('Item adicionado com sucesso!');
    limparCampos();
    recarregar();
  }

  function cancelarAdicao() {
    setEscolhendo(false);
    setPendente(null);
  }

  async function atualizar() {
    if (!selecionada) {
      alertas.erro('Selecione uma nota na tabela para atualizar.');
      return;
    }
    const nova = montarNota();
    if (!nova) {
      return;
    }
    try {
      const chaveMudou = nova.numero !== selecionada.numero || nova.fornecedor !== selecionada.fornecedor;
      if (chaveMudou && (await notaService.notaExiste(nova))) {
        alertas.erro('Já existe outra nota com esse número e fornecedor.');
        return;
      }
      await notaService.atualizar(nova, selecionada.numero, selecionada.fornecedor);
      alertas.sucesso('Item atualizado com sucesso!');
      limparCampos();
      recarregar();
    } catch (e) {
      alertas.erro(e instanceof Error ? e.message : 'Erro inesperado.');
    }
  }

  async function deletar() {
    if (!selecionada) {
      return;
    }
    if (!(await alertas.confirmar('Tem certeza que deseja remover esse item?'))) {
      return;
    }
    try {
      await notaService.deletar(selecionada.numero, selecionada.fornecedor);
      alertas.sucesso('Item removido com sucesso!');
      limparCampos();
      recarregar();
    } catch (e) {
      alertas.erro(e instanceof Error ? e.message : 'Erro inesperado.');
    }
  }

  async function pesquisar() {
    const texto = pesquisa.trim();
    if (!texto) {
      recarregar();
      return;
    }
    if (!/^\d+$/.test(texto)) {
      return;
    }
    try {
      setNotas(await notaService.pesquisar(Number(texto)));
    } catch (e) {
      alertas.erro(e instanceof Error ? e.message : 'Erro inesperado.');
    }
  }

  const cabecalho = (
    <View style={estilos.formulario}>
      <Campo rotulo="Número da NF *" value={numero} onChangeText={setNumero} keyboardType="number-pad" />
      <Campo rotulo="Fornecedor *" value={fornecedor} onChangeText={setFornecedor} />
      <View style={estilos.linha}>
        <View style={estilos.coluna}>
          <Campo
            rotulo="Data de Emissão *"
            value={dataEmissao}
            onChangeText={(t) => setDataEmissao(mascararData(t))}
            keyboardType="number-pad"
            placeholder="DD/MM/AAAA"
          />
        </View>
        <View style={estilos.coluna}>
          <Campo
            rotulo="Data de Vencimento *"
            value={dataVencimento}
            onChangeText={(t) => setDataVencimento(mascararData(t))}
            keyboardType="number-pad"
            placeholder="DD/MM/AAAA"
          />
        </View>
      </View>
      <Campo rotulo="Valor Total *" value={valorTotal} onChangeText={setValorTotal} keyboardType="decimal-pad" />
      <Campo rotulo="Observação" value={observacao} onChangeText={setObservacao} />
      <View style={estilos.botoes}>
        <Botao titulo="Adicionar" onPress={adicionar} />
        <Botao titulo="Atualizar" onPress={atualizar} />
        <Botao titulo="Deletar" tipo="perigo" onPress={deletar} />
        <Botao titulo="Limpar" tipo="neutro" onPress={limparCampos} />
      </View>
      <View style={estilos.pesquisa}>
        <View style={estilos.coluna}>
          <Campo
            rotulo="Pesquisar"
            value={pesquisa}
            onChangeText={setPesquisa}
            keyboardType="number-pad"
            placeholder="Digite o n° da NF"
            onSubmitEditing={pesquisar}
          />
        </View>
        <Botao titulo="Pesquisar" onPress={pesquisar} />
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView style={estilos.tela} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <FlatList
        data={notas}
        keyExtractor={(n) => `${n.numero}-${n.fornecedor}`}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={estilos.conteudo}
        ListHeaderComponent={cabecalho}
        ListEmptyComponent={<Text style={estilos.vazio}>Nenhum item na tabela.</Text>}
        renderItem={({ item }) => (
          <CartaoItem
            selecionado={
              selecionada?.numero === item.numero && selecionada?.fornecedor === item.fornecedor
            }
            onPress={() => selecionar(item)}>
            <Text style={{ fontSize: 16, fontWeight: '700' }}>NF {item.numero}</Text>
            <Text>Fornecedor: {item.fornecedor}</Text>
            <Text>Emissão: {isoParaBr(item.dataEmissao)}</Text>
            <Text>Vencimento: {isoParaBr(item.dataVencimento)}</Text>
            <Text>Valor Total: {formatarValor(item.valorTotal)}</Text>
            {item.observacao ? <Text>Observação: {item.observacao}</Text> : null}
          </CartaoItem>
        )}
      />
      <EscolhaAdicao
        visivel={escolhendo}
        onPadrao={adicionarPadrao}
        onProcedure={adicionarViaProcedure}
        onCancelar={cancelarAdicao}
      />
    </KeyboardAvoidingView>
  );
}
