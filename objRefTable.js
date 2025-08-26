const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.EightDir,
		C3.Behaviors.scrollto,
		C3.Behaviors.Orbit,
		C3.Behaviors.Sin,
		C3.Behaviors.Bullet,
		C3.Behaviors.solid,
		C3.Plugins.Mouse,
		C3.Plugins.Text,
		C3.Behaviors.Anchor,
		C3.Plugins.Keyboard,
		C3.Plugins.System.Cnds.EveryTick,
		C3.Plugins.Sprite.Acts.SetTowardPosition,
		C3.Plugins.Mouse.Exps.X,
		C3.Plugins.Mouse.Exps.Y,
		C3.Plugins.Mouse.Cnds.OnClick,
		C3.Plugins.Sprite.Acts.Spawn,
		C3.Plugins.System.Cnds.Every,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.ResetGlobals,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.System.Acts.RestartLayout,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.System.Cnds.CompareVar,
		C3.Plugins.Sprite.Acts.SetVisible,
		C3.Plugins.Sprite.Acts.SetCollisions,
		C3.Plugins.System.Acts.GoToLayout
	];
};
self.C3_JsPropNameTable = [
	{"8Direções": 0},
	{CentrarEm: 0},
	{Jogador: 0},
	{Órbita: 0},
	{Senóide: 0},
	{Inimigos: 0},
	{Chave: 0},
	{Projétil: 0},
	{Tiros_Jogador: 0},
	{Tiros_Inimigos: 0},
	{Sólido: 0},
	{Portal: 0},
	{Mouse: 0},
	{Âncora: 0},
	{Pontos: 0},
	{Texto2: 0},
	{Teclado: 0},
	{chaveportal: 0},
	{destravachave: 0}
];

self.InstanceType = {
	Jogador: class extends self.ISpriteInstance {},
	Inimigos: class extends self.ISpriteInstance {},
	Chave: class extends self.ISpriteInstance {},
	Tiros_Jogador: class extends self.ISpriteInstance {},
	Tiros_Inimigos: class extends self.ISpriteInstance {},
	Sólido: class extends self.ISpriteInstance {},
	Portal: class extends self.ISpriteInstance {},
	Mouse: class extends self.IInstance {},
	Pontos: class extends self.ITextInstance {},
	Texto2: class extends self.ITextInstance {},
	Teclado: class extends self.IInstance {}
}