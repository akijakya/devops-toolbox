{
  description = "devops-toolbox dev shell";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-25.05";

  outputs = { self, nixpkgs }:
    let
      systems = [ "x86_64-linux" "aarch64-linux" "x86_64-darwin" "aarch64-darwin" ];
      forAllSystems = f: nixpkgs.lib.genAttrs systems (system: f nixpkgs.legacyPackages.${system});
    in
    {
      devShells = forAllSystems (pkgs: {
        default = pkgs.mkShell {
          packages = with pkgs; [
            # task runners
            go-task
            just
            gnumake

            # app + operator
            nodejs_20
            go

            # k8s
            kubectl
            kustomize
            kubernetes-helm
            kind
            tilt
            fluxcd
            argocd

            # linters
            hadolint
            actionlint
            prometheus # for promtool

            # iac, terraform itself is unfree now
            opentofu
            pulumi-bin

            jq
            yq-go
          ];

          shellHook = ''
            echo "devops-toolbox shell, run 'task --list'"
          '';
        };
      });
    };
}
