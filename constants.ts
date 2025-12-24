import { CodeFile } from './types';

export const PROJECT_TITLE = "CryptoGraphGuard";
export const PROJECT_SUBTITLE = "A Novel Blockchain Fraud Detection ML Project";
export const PROJECT_DESC = "Leveraging Graph Neural Networks (GNNs) and Semi-Supervised Learning to detect illicit activity in cryptocurrency transaction networks.";

export const CODE_FILES: CodeFile[] = [
  {
    name: 'data_loader.py',
    language: 'python',
    description: 'Loads and processes the Elliptic Bitcoin dataset into a graph format.',
    content: `import pandas as pd
import numpy as np

def load_elliptic_data(data_dir="data"):
    # Load features, labels, and edges
    features = pd.read_csv(f"{data_dir}/elliptic_txs_features.csv", header=None)
    labels = pd.read_csv(f"{data_dir}/elliptic_txs_classes.csv", header=None)
    edges = pd.read_csv(f"{data_dir}/elliptic_txs_edgelist.csv", header=None)

    # Convert features to float matrix
    X = features.values.astype(np.float32)

    # Prepare labels: 1 for illicit, 0 for licit/unknown
    y_raw = labels.values[:,1]
    y = np.where(y_raw == 1, 1, 0).astype(np.float32)

    # Edge index: transpose so shape = [2, num_edges]
    edge_index = edges.values.T.astype(np.int64)
    
    return X, y, edge_index

if __name__ == "__main__":
    X, y, edge_index = load_elliptic_data()
    print(f"Loaded {X.shape[0]} transactions.")`
  },
  {
    name: 'model.py',
    language: 'python',
    description: 'Defines the Graph Autoencoder (GraphAE) architecture.',
    content: `import torch
import torch.nn as nn
from torch_geometric.nn import SAGEConv

class GraphAE(nn.Module):
    def __init__(self, in_channels, hidden_channels):
        super(GraphAE, self).__init__()
        # GraphSAGE Convolution Layers
        self.conv1 = SAGEConv(in_channels, hidden_channels)
        self.conv2 = SAGEConv(hidden_channels, hidden_channels // 2)

    def forward(self, x, edge_index):
        h = torch.relu(self.conv1(x, edge_index))
        z = torch.relu(self.conv2(h, edge_index))
        return z # Latent embeddings

class EdgeDecoder(nn.Module):
    def __init__(self, embedding_dim):
        super(EdgeDecoder, self).__init__()
        self.fc1 = nn.Linear(embedding_dim * 2, embedding_dim)
        self.fc2 = nn.Linear(embedding_dim, 1)

    def forward(self, z, edge_index):
        src, dst = edge_index
        # Concatenate source and destination embeddings
        edge_feat = torch.cat([z[src], z[dst]], dim=1)
        x = torch.relu(self.fc1(edge_feat))
        out = torch.sigmoid(self.fc2(x))
        return out.squeeze()`
  },
  {
    name: 'train.py',
    language: 'python',
    description: 'The training loop utilizing unsupervised anomaly detection.',
    content: `import torch
import torch.nn.functional as F
from model import GraphAE, EdgeDecoder

# Hyperparameters
EPOCHS = 40
LR = 0.005
EMBED_DIM = 64

# Initialize
model = GraphAE(in_channels=166, hidden_channels=EMBED_DIM)
decoder = EdgeDecoder(EMBED_DIM // 2)
optimizer = torch.optim.Adam(
    list(model.parameters()) + list(decoder.parameters()), 
    lr=LR
)

# Training Loop
model.train()
for epoch in range(1, EPOCHS + 1):
    optimizer.zero_grad()
    
    # Forward pass
    z = model(data.x, data.edge_index)
    preds = decoder(z, data.edge_index)
    
    # Unsupervised Loss (Reconstruction)
    loss = F.binary_cross_entropy(preds, edge_labels)
    
    loss.backward()
    optimizer.step()
    
    if epoch % 10 == 0:
        print(f"Epoch {epoch:02d}, Loss: {loss.item():.4f}")`
  }
];
