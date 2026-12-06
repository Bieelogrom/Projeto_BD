import { useEffect, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, Text, View } from 'react-native';

import { Botao } from '@/components/Botao';
import { Campo } from '@/components/Campo';
import { CartaoItem } from '@/components/CartaoItem';
import { estilos } from '@/estilos';
import * as fornecedorService from '@/services/fornecedorService';
import type { Fornecedor } from '@/types';
import * as alertas from '@/utils/alertas';
import { formatarCnpj, somenteNumeros } from '@/utils/formatacao';

export default function FornecedoresScreen() {
  const [cnpj, setCnpj] = useState('');
  const [razaoSocial, setRazaoSocial] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [pesquisa, setPesquisa] = useState('');
  const [fornecedores, setFornecedores] = useState<Fornecedor[]>([]);
  const [selecionado, setSelecionado] = useState<Fornecedor | null>(null);

  useEffect(() => {
    carregar('');
  }, []);

  async function carregar(trecho: string) {
    try {
      if (!trecho.trim()) {
        setFornecedores(await fornecedorService.listarTodos());
      } else {
        setFornecedores(await fornecedorService.pesquisarPorNome(trecho.trim()));
      }
    } catch (e) {
      alertas.erro(e instanceof Error ? e.message : 'Erro inesperado.');
    }
  }

  function limparCampos() {
    setSelecionado(null);
    setCnpj('');
    setRazaoSocial('');
    setTelefone('');
    setEmail('');
  }

  function selecionar(f: Fornecedor) {
    setSelecionado(f);
    setCnpj(f.cnpj);
    setRazaoSocial(f.razaoSocial);
    setTelefone(f.telefone ?? '');
    setEmail(f.email ?? '');
  }

  function montar(id: number): Fornecedor {
    return {
      id,
      cnpj: somenteNumeros(cnpj),
      razaoSocial: razaoSocial.trim(),
      telefone,
      email,
    };
  }

  function validar(): boolean {
    const aviso = fornecedorService.validarCampos(cnpj, razaoSocial, email);
    if (aviso.trim()) {
      alertas.erro(aviso);
      return false;
    }
    return true;
  }

  async function adicionar() {
    if (!validar()) {
      return;
    }
    try {
      if (await fornecedorService.cnpjExiste(cnpj, 0)) {
        alertas.erro('Já existe um fornecedor com esse CNPJ.');
        return;
      }
      await fornecedorService.adicionar(montar(0));
      alertas.sucesso('Fornecedor adicionado com sucesso!');
      limparCampos();
      carregar(pesquisa);
    } catch (e) {
      alertas.erro(e instanceof Error ? e.message : 'Erro inesperado.');
    }
  }

  async function atualizar() {
    if (!selecionado) {
      alertas.erro('Selecione um fornecedor na tabela para atualizar.');
      return;
    }
    if (!validar()) {
      return;
    }
    try {
      if (await fornecedorService.cnpjExiste(cnpj, selecionado.id)) {
        alertas.erro('Já existe outro fornecedor com esse CNPJ.');
        return;
      }
      await fornecedorService.atualizar(montar(selecionado.id));
      alertas.sucesso('Fornecedor atualizado com sucesso!');
      limparCampos();
      carregar(pesquisa);
    } catch (e) {
      alertas.erro(e instanceof Error ? e.message : 'Erro inesperado.');
    }
  }

  async function deletar() {
    if (!selecionado) {
      alertas.erro('Selecione um fornecedor na tabela para deletar.');
      return;
    }
    if (!(await alertas.confirmar(`Tem certeza que deseja remover ${selecionado.razaoSocial}?`))) {
      return;
    }
    try {
      await fornecedorService.deletar(selecionado.id);
      alertas.sucesso('Fornecedor removido com sucesso!');
      limparCampos();
      carregar(pesquisa);
    } catch (e) {
      alertas.erro(e instanceof Error ? e.message : 'Erro inesperado.');
    }
  }

  const cabecalho = (
    <View style={estilos.formulario}>
      <Campo
        rotulo="CNPJ *"
        value={cnpj}
        onChangeText={setCnpj}
        keyboardType="number-pad"
        placeholder="Somente números"
      />
      <Campo rotulo="Razão social *" value={razaoSocial} onChangeText={setRazaoSocial} />
      <Campo rotulo="Telefone" value={telefone} onChangeText={setTelefone} keyboardType="phone-pad" />
      <Campo
        rotulo="E-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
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
            placeholder="Parte da razão social"
            onSubmitEditing={() => carregar(pesquisa)}
          />
        </View>
        <Botao titulo="Pesquisar" onPress={() => carregar(pesquisa)} />
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView style={estilos.tela} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <FlatList
        data={fornecedores}
        keyExtractor={(f) => String(f.id)}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={estilos.conteudo}
        ListHeaderComponent={cabecalho}
        ListEmptyComponent={<Text style={estilos.vazio}>Nenhum item na tabela.</Text>}
        renderItem={({ item }) => (
          <CartaoItem selecionado={selecionado?.id === item.id} onPress={() => selecionar(item)}>
            <Text style={{ fontSize: 16, fontWeight: '700' }}>{item.razaoSocial}</Text>
            <Text>CNPJ: {formatarCnpj(item.cnpj)}</Text>
            {item.telefone ? <Text>Telefone: {item.telefone}</Text> : null}
            {item.email ? <Text>E-mail: {item.email}</Text> : null}
          </CartaoItem>
        )}
      />
    </KeyboardAvoidingView>
  );
}
